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
// Ported from androidx/graphics/graphics-shapes/src/commonMain/kotlin/androidx/graphics/shapes/FeatureMapping.kt

import { Corner, type Feature } from './features';
import { DoubleMapper, progressDistance, progressInRange } from './floatMapping';
import { Point } from './point';
import { DistanceEpsilon } from './utils';

export interface ProgressableFeature {
  progress: number;
  feature: Feature;
}

/** Maps the corners of one shape onto the corners of another, by outline progress. */
export function featureMapper(features1: ProgressableFeature[], features2: ProgressableFeature[]): DoubleMapper {
  const filtered1 = features1.filter((f) => f.feature instanceof Corner);
  const filtered2 = features2.filter((f) => f.feature instanceof Corner);
  return new DoubleMapper(...doMapping(filtered1, filtered2));
}

/**
 * Pairs features greedily from the closest pair up, skipping any pair that reuses a feature or
 * would add a crossing. Returns (progress1, progress2) pairs sorted by progress1.
 */
export function doMapping(features1: ProgressableFeature[], features2: ProgressableFeature[]): [number, number][] {
  const distanceVertexList: { distance: number; f1: ProgressableFeature; f2: ProgressableFeature }[] = [];
  for (const f1 of features1) {
    for (const f2 of features2) {
      const d = featureDistSquared(f1.feature, f2.feature);
      if (d !== Number.MAX_VALUE) distanceVertexList.push({ distance: d, f1, f2 });
    }
  }
  distanceVertexList.sort((a, b) => a.distance - b.distance);

  if (distanceVertexList.length === 0) return [[0, 0], [0.5, 0.5]];
  if (distanceVertexList.length === 1) {
    const f1 = distanceVertexList[0].f1.progress;
    const f2 = distanceVertexList[0].f2.progress;
    return [
      [f1, f2],
      [(f1 + 0.5) % 1, (f2 + 0.5) % 1],
    ];
  }

  const mapping: [number, number][] = [];
  const usedF1 = new Set<ProgressableFeature>();
  const usedF2 = new Set<ProgressableFeature>();
  for (const { f1, f2 } of distanceVertexList) {
    if (usedF1.has(f1) || usedF2.has(f2)) continue;

    let insertionIndex = 0;
    while (insertionIndex < mapping.length && mapping[insertionIndex][0] < f1.progress) insertionIndex++;
    if (insertionIndex < mapping.length && mapping[insertionIndex][0] === f1.progress) {
      throw new Error("There can't be two features with the same progress");
    }

    const n = mapping.length;
    if (n >= 1) {
      const [before1, before2] = mapping[(insertionIndex + n - 1) % n];
      const [after1, after2] = mapping[insertionIndex % n];
      // Features too close together make the DoubleMapper unstable.
      if (
        progressDistance(f1.progress, before1) < DistanceEpsilon ||
        progressDistance(f1.progress, after1) < DistanceEpsilon ||
        progressDistance(f2.progress, before2) < DistanceEpsilon ||
        progressDistance(f2.progress, after2) < DistanceEpsilon
      ) {
        continue;
      }
      if (n > 1 && !progressInRange(f2.progress, before2, after2)) continue;
    }

    mapping.splice(insertionIndex, 0, [f1.progress, f2.progress]);
    usedF1.add(f1);
    usedF2.add(f2);
  }
  return mapping;
}

export function featureDistSquared(f1: Feature, f2: Feature): number {
  // An "infinite" distance keeps convex corners from mapping to concave ones.
  if (f1 instanceof Corner && f2 instanceof Corner && f1.convex !== f2.convex) return Number.MAX_VALUE;
  return featureRepresentativePoint(f1).minus(featureRepresentativePoint(f2)).getDistanceSquared();
}

export function featureRepresentativePoint(feature: Feature): Point {
  const first = feature.cubics[0];
  const last = feature.cubics[feature.cubics.length - 1];
  return new Point((first.anchor0X + last.anchor1X) / 2, (first.anchor0Y + last.anchor1Y) / 2);
}
