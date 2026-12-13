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
// Ported from androidx/graphics/graphics-shapes/src/commonMain/kotlin/androidx/graphics/shapes/FloatMapping.kt

import { DistanceEpsilon, positiveModulo } from './utils';

/** Whether `progress` lies in the range, which wraps around 1 when `progressTo < progressFrom`. */
export function progressInRange(progress: number, progressFrom: number, progressTo: number): boolean {
  return progressTo >= progressFrom
    ? progress >= progressFrom && progress <= progressTo
    : progress >= progressFrom || progress <= progressTo;
}

export function linearMap(xValues: number[], yValues: number[], x: number): number {
  if (!(x >= 0 && x <= 1)) throw new Error(`Invalid progress: ${x}`);
  const segmentStartIndex = xValues.findIndex((_, i) =>
    progressInRange(x, xValues[i], xValues[(i + 1) % xValues.length]),
  );
  if (segmentStartIndex < 0) throw new Error('No segment contains the progress');
  const segmentEndIndex = (segmentStartIndex + 1) % xValues.length;
  const segmentSizeX = positiveModulo(xValues[segmentEndIndex] - xValues[segmentStartIndex], 1);
  const segmentSizeY = positiveModulo(yValues[segmentEndIndex] - yValues[segmentStartIndex], 1);
  const positionInSegment =
    segmentSizeX < 0.001 ? 0.5 : positiveModulo(x - xValues[segmentStartIndex], 1) / segmentSizeX;
  return positiveModulo(yValues[segmentStartIndex] + segmentSizeY * positionInSegment, 1);
}

/**
 * Maps progress in [0..1) on one shape to progress on another and back, interpolating linearly
 * between the given (source, target) pairs and wrapping around.
 */
export class DoubleMapper {
  private readonly sourceValues: number[];
  private readonly targetValues: number[];

  constructor(...mappings: [number, number][]) {
    this.sourceValues = mappings.map((m) => m[0]);
    this.targetValues = mappings.map((m) => m[1]);
    validateProgress(this.sourceValues);
    validateProgress(this.targetValues);
  }

  map(x: number): number {
    return linearMap(this.sourceValues, this.targetValues, x);
  }

  mapBack(x: number): number {
    return linearMap(this.targetValues, this.sourceValues, x);
  }

  // Two points on the diagonal, spread apart to minimise float error.
  static readonly Identity = new DoubleMapper([0, 0], [0.5, 0.5]);
}

/** Progress values must be in [0, 1) and increase, except for at most one wrap-around. */
export function validateProgress(p: number[]): void {
  let prev = p[p.length - 1];
  let wraps = 0;
  for (const curr of p) {
    if (!(curr >= 0 && curr < 1)) throw new Error(`FloatMapping - Progress outside of range: ${p.join(', ')}`);
    if (!(progressDistance(curr, prev) > DistanceEpsilon)) {
      throw new Error(`FloatMapping - Progress repeats a value: ${p.join(', ')}`);
    }
    if (curr < prev) {
      wraps++;
      if (wraps > 1) throw new Error(`FloatMapping - Progress wraps more than once: ${p.join(', ')}`);
    }
    prev = curr;
  }
}

/** Distance between two progress values, wrapping: 0.99 apart is 0.01 apart. */
export function progressDistance(p1: number, p2: number): number {
  const d = Math.abs(p1 - p2);
  return Math.min(d, 1 - d);
}
