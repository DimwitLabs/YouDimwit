/*
 * Copyright 2023 The Android Open Source Project
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */
// Ported from androidx/graphics/graphics-shapes/src/commonMain/kotlin/androidx/graphics/shapes/PolygonMeasure.kt

import type { Cubic } from './cubic';
import { Corner, type Feature } from './features';
import type { ProgressableFeature } from './featureMapping';
import type { RoundedPolygon } from './roundedPolygon';
import { DistanceEpsilon, positiveModulo } from './utils';

/** Measures a cubic (any monotone size: length, angle...) and finds where a measure is reached. */
export interface Measurer {
  measureCubic(c: Cubic): number;
  /** The parameter t at which measure `m` (capped to the cubic's size) is reached. */
  findCubicCutPoint(c: Cubic, m: number): number;
}

/**
 * Approximates arc length with a polyline. Three segments are at least 98.5% accurate on a
 * circular arc, the worst case for these shapes.
 */
export class LengthMeasurer implements Measurer {
  private readonly segments = 3;

  measureCubic(c: Cubic): number {
    return this.closestProgressTo(c, Number.POSITIVE_INFINITY)[1];
  }

  findCubicCutPoint(c: Cubic, m: number): number {
    return this.closestProgressTo(c, m)[0];
  }

  private closestProgressTo(cubic: Cubic, threshold: number): [number, number] {
    let total = 0;
    let remainder = threshold;
    let prev = cubic.pointOnCurve(0);
    for (let i = 1; i <= this.segments; i++) {
      const progress = i / this.segments;
      const point = cubic.pointOnCurve(progress);
      const segment = point.minus(prev).getDistance();
      if (segment >= remainder) {
        return [progress - (1 - remainder / segment) / this.segments, threshold];
      }
      remainder -= segment;
      total += segment;
      prev = point;
    }
    return [1, total];
  }
}

/** A cubic with the [0..1] outline progress range it covers on its polygon. */
export class MeasuredCubic {
  readonly measuredSize: number;

  constructor(
    private readonly measurer: Measurer,
    readonly cubic: Cubic,
    public startOutlineProgress: number,
    public endOutlineProgress: number,
  ) {
    if (!(endOutlineProgress >= startOutlineProgress)) {
      throw new Error('endOutlineProgress is expected to be equal or greater than startOutlineProgress');
    }
    this.measuredSize = measurer.measureCubic(cubic);
  }

  updateProgressRange(startOutlineProgress = this.startOutlineProgress, endOutlineProgress = this.endOutlineProgress): void {
    if (!(endOutlineProgress >= startOutlineProgress)) {
      throw new Error('endOutlineProgress is expected to be equal or greater than startOutlineProgress');
    }
    this.startOutlineProgress = startOutlineProgress;
    this.endOutlineProgress = endOutlineProgress;
  }

  cutAtProgress(cutOutlineProgress: number): [MeasuredCubic, MeasuredCubic] {
    // Float error upstream can land the cut just outside this cubic.
    const bounded = Math.min(Math.max(cutOutlineProgress, this.startOutlineProgress), this.endOutlineProgress);
    const outlineProgressSize = this.endOutlineProgress - this.startOutlineProgress;
    const progressFromStart = bounded - this.startOutlineProgress;
    const relativeProgress = progressFromStart / outlineProgressSize;
    const t = this.measurer.findCubicCutPoint(this.cubic, relativeProgress * this.measuredSize);
    if (!(t >= 0 && t <= 1)) throw new Error('Cubic cut point is expected to be between 0 and 1');
    const [c1, c2] = this.cubic.split(t);
    return [
      new MeasuredCubic(this.measurer, c1, this.startOutlineProgress, bounded),
      new MeasuredCubic(this.measurer, c2, bounded, this.endOutlineProgress),
    ];
  }
}

export class MeasuredPolygon {
  readonly cubics: MeasuredCubic[];

  private constructor(
    private readonly measurer: Measurer,
    readonly features: ProgressableFeature[],
    cubics: Cubic[],
    outlineProgress: number[],
  ) {
    if (outlineProgress.length !== cubics.length + 1) {
      throw new Error('Outline progress size is expected to be the cubics size + 1');
    }
    if (outlineProgress[0] !== 0) throw new Error('First outline progress value is expected to be zero');
    if (outlineProgress[outlineProgress.length - 1] !== 1) {
      throw new Error('Last outline progress value is expected to be one');
    }

    const measuredCubics: MeasuredCubic[] = [];
    let startOutlineProgress = 0;
    for (let index = 0; index < cubics.length; index++) {
      if (outlineProgress[index + 1] - outlineProgress[index] > DistanceEpsilon) {
        measuredCubics.push(new MeasuredCubic(measurer, cubics[index], startOutlineProgress, outlineProgress[index + 1]));
        startOutlineProgress = outlineProgress[index + 1];
      }
    }
    // Empty cubics may have been dropped from the end.
    measuredCubics[measuredCubics.length - 1].updateProgressRange(undefined, 1);
    this.cubics = measuredCubics;
  }

  /**
   * An equivalent polygon that starts at `cuttingPoint`: the cubic crossing it is cut in two and
   * the outline progress of everything is shifted so the new start is 0.
   */
  cutAndShift(cuttingPoint: number): MeasuredPolygon {
    if (!(cuttingPoint >= 0 && cuttingPoint <= 1)) throw new Error('Cutting point is expected to be between 0 and 1');
    if (cuttingPoint < DistanceEpsilon) return this;

    const cubics = this.cubics;
    const targetIndex = cubics.findIndex(
      (c) => cuttingPoint >= c.startOutlineProgress && cuttingPoint <= c.endOutlineProgress,
    );
    const [b1, b2] = cubics[targetIndex].cutAtProgress(cuttingPoint);

    const retCubics: Cubic[] = [b2.cubic];
    for (let i = 1; i < cubics.length; i++) retCubics.push(cubics[(i + targetIndex) % cubics.length].cubic);
    retCubics.push(b1.cubic);

    const retOutlineProgress: number[] = [];
    for (let index = 0; index < cubics.length + 2; index++) {
      if (index === 0) retOutlineProgress.push(0);
      else if (index === cubics.length + 1) retOutlineProgress.push(1);
      else {
        const cubicIndex = (targetIndex + index - 1) % cubics.length;
        retOutlineProgress.push(positiveModulo(cubics[cubicIndex].endOutlineProgress - cuttingPoint, 1));
      }
    }

    const newFeatures = this.features.map((f) => ({
      progress: positiveModulo(f.progress - cuttingPoint, 1),
      feature: f.feature,
    }));

    return new MeasuredPolygon(this.measurer, newFeatures, retCubics, retOutlineProgress);
  }

  static measurePolygon(measurer: Measurer, polygon: RoundedPolygon): MeasuredPolygon {
    const cubics: Cubic[] = [];
    const featureToCubic: [Feature, number][] = [];

    // A corner is represented by its middle cubic.
    for (const feature of polygon.features) {
      for (let cubicIndex = 0; cubicIndex < feature.cubics.length; cubicIndex++) {
        if (feature instanceof Corner && cubicIndex === Math.floor(feature.cubics.length / 2)) {
          featureToCubic.push([feature, cubics.length]);
        }
        cubics.push(feature.cubics[cubicIndex]);
      }
    }

    const measures = [0];
    for (const cubic of cubics) {
      const m = measurer.measureCubic(cubic);
      if (!(m >= 0)) throw new Error('Measured cubic is expected to be greater or equal to zero');
      measures.push(measures[measures.length - 1] + m);
    }
    const totalMeasure = measures[measures.length - 1];
    const outlineProgress = measures.map((m) => m / totalMeasure);

    const features = featureToCubic.map(([feature, ix]) => ({
      progress: positiveModulo((outlineProgress[ix] + outlineProgress[ix + 1]) / 2, 1),
      feature,
    }));

    return new MeasuredPolygon(measurer, features, cubics, outlineProgress);
  }
}
