/*
 * Copyright 2022 The Android Open Source Project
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
// Ported from androidx/graphics/graphics-shapes/src/commonMain/kotlin/androidx/graphics/shapes/Morph.kt

import { Cubic } from './cubic';
import { featureMapper } from './featureMapping';
import { LengthMeasurer, MeasuredPolygon, type MeasuredCubic } from './polygonMeasure';
import type { RoundedPolygon } from './roundedPolygon';
import { AngleEpsilon, interpolate, positiveModulo } from './utils';

/**
 * Animates between two polygons. Their corners are matched by proximity and concavity, and their
 * cubics are cut where needed so both outlines have the same number of matched cubics.
 */
export class Morph {
  /** Matched (start, end) cubic pairs; interpolating each pair gives the shape at a progress. */
  readonly morphMatch: [Cubic, Cubic][];

  constructor(
    private readonly start: RoundedPolygon,
    private readonly end: RoundedPolygon,
  ) {
    this.morphMatch = Morph.match(start, end);
  }

  calculateBounds(bounds: number[] = [0, 0, 0, 0], approximate = true): number[] {
    this.start.calculateBounds(bounds, approximate);
    const [minX, minY, maxX, maxY] = bounds;
    this.end.calculateBounds(bounds, approximate);
    bounds[0] = Math.min(minX, bounds[0]);
    bounds[1] = Math.min(minY, bounds[1]);
    bounds[2] = Math.max(maxX, bounds[2]);
    bounds[3] = Math.max(maxY, bounds[3]);
    return bounds;
  }

  calculateMaxBounds(bounds: number[] = [0, 0, 0, 0]): number[] {
    this.start.calculateMaxBounds(bounds);
    const [minX, minY, maxX, maxY] = bounds;
    this.end.calculateMaxBounds(bounds);
    bounds[0] = Math.min(minX, bounds[0]);
    bounds[1] = Math.min(minY, bounds[1]);
    bounds[2] = Math.max(maxX, bounds[2]);
    bounds[3] = Math.max(maxY, bounds[3]);
    return bounds;
  }

  /**
   * The shape at `progress`: 0 is the start, 1 the end. Values a little outside 0..1 overshoot,
   * e.g. for a bounce.
   */
  asCubics(progress: number): Cubic[] {
    const out: Cubic[] = [];
    // Ending on the exact first anchor avoids rendering artifacts from a tiny gap.
    let firstCubic: Cubic | null = null;
    let lastCubic: Cubic | null = null;
    for (const [a, b] of this.morphMatch) {
      const cubic = new Cubic(a.points.map((v, i) => interpolate(v, b.points[i], progress)));
      if (!firstCubic) firstCubic = cubic;
      if (lastCubic) out.push(lastCubic);
      lastCubic = cubic;
    }
    if (lastCubic && firstCubic) {
      out.push(
        Cubic.of(
          lastCubic.anchor0X,
          lastCubic.anchor0Y,
          lastCubic.control0X,
          lastCubic.control0Y,
          lastCubic.control1X,
          lastCubic.control1Y,
          firstCubic.anchor0X,
          firstCubic.anchor0Y,
        ),
      );
    }
    return out;
  }

  /**
   * Measures both outlines, maps p1's features onto p2's, rotates p2 so its start lines up with
   * p1's, then walks both outlines together, cutting whichever cubic runs past the other.
   */
  static match(p1: RoundedPolygon, p2: RoundedPolygon): [Cubic, Cubic][] {
    const measuredPolygon1 = MeasuredPolygon.measurePolygon(new LengthMeasurer(), p1);
    const measuredPolygon2 = MeasuredPolygon.measurePolygon(new LengthMeasurer(), p2);

    const doubleMapper = featureMapper(measuredPolygon1.features, measuredPolygon2.features);

    const polygon2CutPoint = doubleMapper.map(0);

    const bs1 = measuredPolygon1.cubics;
    const bs2 = measuredPolygon2.cutAndShift(polygon2CutPoint).cubics;

    const ret: [Cubic, Cubic][] = [];
    let i1 = 0;
    let i2 = 0;
    let b1: MeasuredCubic | undefined = bs1[i1++];
    let b2: MeasuredCubic | undefined = bs2[i2++];
    while (b1 && b2) {
      // Progress is measured on p1's outline.
      const b1a = i1 === bs1.length ? 1 : b1.endOutlineProgress;
      const b2a = i2 === bs2.length ? 1 : doubleMapper.mapBack(positiveModulo(b2.endOutlineProgress + polygon2CutPoint, 1));
      const minb = Math.min(b1a, b2a);

      let seg1: MeasuredCubic;
      let newb1: MeasuredCubic | undefined;
      if (b1a > minb + AngleEpsilon) [seg1, newb1] = b1.cutAtProgress(minb);
      else [seg1, newb1] = [b1, bs1[i1++]];

      let seg2: MeasuredCubic;
      let newb2: MeasuredCubic | undefined;
      if (b2a > minb + AngleEpsilon) {
        [seg2, newb2] = b2.cutAtProgress(positiveModulo(doubleMapper.map(minb) - polygon2CutPoint, 1));
      } else [seg2, newb2] = [b2, bs2[i2++]];

      ret.push([seg1.cubic, seg2.cubic]);
      b1 = newb1;
      b2 = newb2;
    }
    if (b1 || b2) throw new Error("Expected both Polygon's Cubic to be fully matched");
    return ret;
  }
}
