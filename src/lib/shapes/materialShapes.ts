/*
 * Copyright 2024 The Android Open Source Project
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
// Ported from androidx/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/MaterialShapes.kt

import { CornerRounding } from './graphics/cornerRounding';
import type { PointTransformer } from './graphics/point';
import { RoundedPolygon } from './graphics/roundedPolygon';
import { circle, rectangle, star } from './graphics/shapes';

const cornerRound15 = new CornerRounding(0.15);
const cornerRound20 = new CornerRounding(0.2);
const cornerRound30 = new CornerRounding(0.3);
const cornerRound50 = new CornerRounding(0.5);
const cornerRound100 = new CornerRounding(1);

// Compose's Matrix.rotateZ: x' = x·cos − y·sin, y' = x·sin + y·cos, in y-down screen space.
function rotate(degrees: number): PointTransformer {
  const r = (degrees * Math.PI) / 180;
  const c = Math.cos(r);
  const s = Math.sin(r);
  return (x, y) => [x * c - y * s, x * s + y * c];
}

function scale(sx: number, sy: number): PointTransformer {
  return (x, y) => [x * sx, y * sy];
}

const rotateNeg45 = rotate(-45);
const rotateNeg90 = rotate(-90);
const rotateNeg135 = rotate(-135);

type PointNRound = [x: number, y: number, r?: CornerRounding];

function toRadians(degrees: number): number {
  return (degrees / 360) * 2 * Math.PI;
}

/**
 * Repeats the points `reps` times around the center. With `mirroring`, every other repetition is
 * the previous one mirrored, so `points` describe half a section.
 */
function doRepeat(points: PointNRound[], reps: number, cx: number, cy: number, mirroring: boolean): PointNRound[] {
  const result: PointNRound[] = [];
  if (mirroring) {
    const angles = points.map(([x, y]) => (Math.atan2(y - cy, x - cx) * 180) / Math.PI);
    const distances = points.map(([x, y]) => Math.hypot(x - cx, y - cy));
    const actualReps = reps * 2;
    const sectionAngle = 360 / actualReps;
    for (let it = 0; it < actualReps; it++) {
      for (let index = 0; index < points.length; index++) {
        const even = it % 2 === 0;
        const i = even ? index : points.length - 1 - index;
        if (i > 0 || even) {
          const a = toRadians(sectionAngle * it + (even ? angles[i] : sectionAngle - angles[i] + 2 * angles[0]));
          result.push([Math.cos(a) * distances[i] + cx, Math.sin(a) * distances[i] + cy, points[i][2]]);
        }
      }
    }
  } else {
    const np = points.length;
    for (let it = 0; it < np * reps; it++) {
      const [x, y, r] = points[it % np];
      const a = toRadians((Math.floor(it / np) * 360) / reps);
      const ox = x - cx;
      const oy = y - cy;
      result.push([ox * Math.cos(a) - oy * Math.sin(a) + cx, ox * Math.sin(a) + oy * Math.cos(a) + cy, r]);
    }
  }
  return result;
}

function customPolygon(pnr: PointNRound[], reps: number, mirroring = false): RoundedPolygon {
  const actualPoints = doRepeat(pnr, reps, 0.5, 0.5, mirroring);
  return RoundedPolygon.fromVertices(
    actualPoints.flatMap(([x, y]) => [x, y]),
    {
      perVertexRounding: actualPoints.map(([, , r]) => r ?? CornerRounding.Unrounded),
      centerX: 0.5,
      centerY: 0.5,
    },
  );
}

const r = (radius: number, smoothing = 0) => new CornerRounding(radius, smoothing);

const builders = {
  circle: () => circle(10),
  square: () => rectangle({ width: 1, height: 1, rounding: cornerRound30 }),
  slanted: () =>
    customPolygon(
      [
        [0.926, 0.97, r(0.189, 0.811)],
        [-0.021, 0.967, r(0.187, 0.057)],
      ],
      2,
    ),
  arch: () =>
    RoundedPolygon.fromNumVertices(4, {
      perVertexRounding: [cornerRound100, cornerRound100, cornerRound20, cornerRound20],
    }).transformed(rotateNeg135),
  fan: () =>
    customPolygon(
      [
        [1.004, 1.0, r(0.148, 0.417)],
        [0.0, 1.0, r(0.151)],
        [0.0, -0.003, r(0.148)],
        [0.978, 0.02, r(0.803)],
      ],
      1,
    ),
  arrow: () =>
    customPolygon(
      [
        [0.5, 0.892, r(0.313)],
        [-0.216, 1.05, r(0.207)],
        [0.499, -0.16, r(0.215, 1.0)],
        [1.225, 1.06, r(0.211)],
      ],
      1,
    ),
  semiCircle: () =>
    rectangle({
      width: 1.6,
      height: 1,
      perVertexRounding: [cornerRound20, cornerRound20, cornerRound100, cornerRound100],
    }),
  oval: () => circle().transformed(scale(1, 0.64)).transformed(rotateNeg45),
  pill: () =>
    customPolygon(
      [
        [0.961, 0.039, r(0.426)],
        [1.001, 0.428],
        [1.0, 0.609, r(1.0)],
      ],
      2,
      true,
    ),
  triangle: () => RoundedPolygon.fromNumVertices(3, { rounding: cornerRound20 }).transformed(rotateNeg90),
  diamond: () =>
    customPolygon(
      [
        [0.5, 1.096, r(0.151, 0.524)],
        [0.04, 0.5, r(0.159)],
      ],
      2,
    ),
  clamShell: () =>
    customPolygon(
      [
        [0.171, 0.841, r(0.159)],
        [-0.02, 0.5, r(0.14)],
        [0.17, 0.159, r(0.159)],
      ],
      2,
    ),
  pentagon: () =>
    customPolygon(
      [
        [0.5, -0.009, r(0.172)],
        [1.03, 0.365, r(0.164)],
        [0.828, 0.97, r(0.169)],
      ],
      1,
      true,
    ),
  gem: () =>
    customPolygon(
      [
        [0.499, 1.023, r(0.241, 0.778)],
        [-0.005, 0.792, r(0.208)],
        [0.073, 0.258, r(0.228)],
        [0.433, -0.0, r(0.491)],
      ],
      1,
      true,
    ),
  sunny: () => star(8, { innerRadius: 0.8, rounding: cornerRound15 }),
  verySunny: () =>
    customPolygon(
      [
        [0.5, 1.08, r(0.085)],
        [0.358, 0.843, r(0.085)],
      ],
      8,
    ),
  cookie4Sided: () =>
    customPolygon(
      [
        [1.237, 1.236, r(0.258)],
        [0.5, 0.918, r(0.233)],
      ],
      4,
    ),
  cookie6Sided: () =>
    customPolygon(
      [
        [0.723, 0.884, r(0.394)],
        [0.5, 1.099, r(0.398)],
      ],
      6,
    ),
  cookie7Sided: () => star(7, { innerRadius: 0.75, rounding: cornerRound50 }).transformed(rotateNeg90),
  cookie9Sided: () => star(9, { innerRadius: 0.8, rounding: cornerRound50 }).transformed(rotateNeg90),
  cookie12Sided: () => star(12, { innerRadius: 0.8, rounding: cornerRound50 }).transformed(rotateNeg90),
  ghostish: () =>
    customPolygon(
      [
        [0.5, 0, r(1.0)],
        [1, 0, r(1.0)],
        [1, 1.14, r(0.254, 0.106)],
        [0.575, 0.906, r(0.253)],
      ],
      1,
      true,
    ),
  clover4Leaf: () =>
    customPolygon(
      [
        [0.5, 0.074],
        [0.725, -0.099, r(0.476)],
      ],
      4,
      true,
    ),
  clover8Leaf: () =>
    customPolygon(
      [
        [0.5, 0.036],
        [0.758, -0.101, r(0.209)],
      ],
      8,
    ),
  burst: () =>
    customPolygon(
      [
        [0.5, -0.006, r(0.006)],
        [0.592, 0.158, r(0.006)],
      ],
      12,
    ),
  softBurst: () =>
    customPolygon(
      [
        [0.193, 0.277, r(0.053)],
        [0.176, 0.055, r(0.053)],
      ],
      10,
    ),
  boom: () =>
    customPolygon(
      [
        [0.457, 0.296, r(0.007)],
        [0.5, -0.051, r(0.007)],
      ],
      15,
    ),
  softBoom: () =>
    customPolygon(
      [
        [0.733, 0.454],
        [0.839, 0.437, r(0.532)],
        [0.949, 0.449, r(0.439, 1.0)],
        [0.998, 0.478, r(0.174)],
      ],
      16,
      true,
    ),
  flower: () =>
    customPolygon(
      [
        [0.37, 0.187],
        [0.416, 0.049, r(0.381)],
        [0.479, 0.001, r(0.095)],
      ],
      8,
      true,
    ),
  puffy: () =>
    customPolygon(
      [
        [0.5, 0.053],
        [0.545, -0.04, r(0.405)],
        [0.67, -0.035, r(0.426)],
        [0.717, 0.066, r(0.574)],
        [0.722, 0.128],
        [0.777, 0.002, r(0.36)],
        [0.914, 0.149, r(0.66)],
        [0.926, 0.289, r(0.66)],
        [0.881, 0.346],
        [0.94, 0.344, r(0.126)],
        [1.003, 0.437, r(0.255)],
      ],
      2,
      true,
    ).transformed(scale(1, 0.742)),
  puffyDiamond: () =>
    customPolygon(
      [
        [0.87, 0.13, r(0.146)],
        [0.818, 0.357],
        [1.0, 0.332, r(0.853)],
      ],
      4,
      true,
    ),
  pixelCircle: () =>
    customPolygon(
      [
        [0.5, 0.0],
        [0.704, 0.0],
        [0.704, 0.065],
        [0.843, 0.065],
        [0.843, 0.148],
        [0.926, 0.148],
        [0.926, 0.296],
        [1.0, 0.296],
      ],
      2,
      true,
    ),
  pixelTriangle: () =>
    customPolygon(
      [
        [0.11, 0.5],
        [0.113, 0.0],
        [0.287, 0.0],
        [0.287, 0.087],
        [0.421, 0.087],
        [0.421, 0.17],
        [0.56, 0.17],
        [0.56, 0.265],
        [0.674, 0.265],
        [0.675, 0.344],
        [0.789, 0.344],
        [0.789, 0.439],
        [0.888, 0.439],
      ],
      1,
      true,
    ),
  bun: () =>
    customPolygon(
      [
        [0.796, 0.5],
        [0.853, 0.518, r(1)],
        [0.992, 0.631, r(1)],
        [0.968, 1.0, r(1)],
      ],
      2,
      true,
    ),
  heart: () =>
    customPolygon(
      [
        [0.5, 0.268, r(0.016)],
        [0.792, -0.066, r(0.958)],
        [1.064, 0.276, r(1.0)],
        [0.501, 0.946, r(0.129)],
      ],
      1,
      true,
    ),
};

export type MaterialShapeName = keyof typeof builders;

export const materialShapeNames = Object.keys(builders) as MaterialShapeName[];

/** The 35 M3 Expressive shapes, each normalized to the (0, 0)-(1, 1) square. */
export const materialShapes = Object.fromEntries(
  materialShapeNames.map((name) => [name, builders[name]().normalized()]),
) as Record<MaterialShapeName, RoundedPolygon>;
