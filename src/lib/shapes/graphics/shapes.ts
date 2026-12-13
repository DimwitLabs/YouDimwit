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
// Ported from androidx/graphics/graphics-shapes/src/commonMain/kotlin/androidx/graphics/shapes/Shapes.kt

import { CornerRounding } from './cornerRounding';
import { Point } from './point';
import { RoundedPolygon } from './roundedPolygon';
import { interpolate, radialToCartesian, TwoPi } from './utils';

/** A circle of `radius`, built by fully rounding a regular polygon of `numVertices`. */
export function circle(numVertices = 8, radius = 1, centerX = 0, centerY = 0): RoundedPolygon {
  if (numVertices < 3) throw new Error('Circle must have at least three vertices');
  // Half the angle between two adjacent vertices.
  const theta = Math.PI / numVertices;
  // The polygon's radius whose inscribed circle has the requested radius.
  const polygonRadius = radius / Math.cos(theta);
  return RoundedPolygon.fromNumVertices(numVertices, {
    rounding: new CornerRounding(radius),
    radius: polygonRadius,
    centerX,
    centerY,
  });
}

export function rectangle(
  options: {
    width?: number;
    height?: number;
    rounding?: CornerRounding;
    perVertexRounding?: CornerRounding[] | null;
    centerX?: number;
    centerY?: number;
  } = {},
): RoundedPolygon {
  const { width = 2, height = 2, rounding = CornerRounding.Unrounded, perVertexRounding, centerX = 0, centerY = 0 } = options;
  const left = centerX - width / 2;
  const top = centerY - height / 2;
  const right = centerX + width / 2;
  const bottom = centerY + height / 2;
  return RoundedPolygon.fromVertices([right, bottom, left, bottom, left, top, right, top], {
    rounding,
    perVertexRounding,
    centerX,
    centerY,
  });
}

/**
 * A star: `numVerticesPerRadius` vertices on the outer radius alternating with as many on the
 * inner one. `innerRounding`, when given, applies to the inner vertices.
 */
export function star(
  numVerticesPerRadius: number,
  options: {
    radius?: number;
    innerRadius?: number;
    rounding?: CornerRounding;
    innerRounding?: CornerRounding | null;
    perVertexRounding?: CornerRounding[] | null;
    centerX?: number;
    centerY?: number;
  } = {},
): RoundedPolygon {
  const {
    radius = 1,
    innerRadius = 0.5,
    rounding = CornerRounding.Unrounded,
    innerRounding,
    centerX = 0,
    centerY = 0,
  } = options;
  if (radius <= 0 || innerRadius <= 0) throw new Error('Star radii must both be greater than 0');
  if (innerRadius >= radius) throw new Error('innerRadius must be less than radius');

  let pvRounding = options.perVertexRounding;
  if (!pvRounding && innerRounding) {
    pvRounding = Array.from({ length: numVerticesPerRadius }, () => [rounding, innerRounding]).flat();
  }
  return RoundedPolygon.fromVertices(starVerticesFromNumVerts(numVerticesPerRadius, radius, innerRadius, centerX, centerY), {
    rounding,
    perVertexRounding: pvRounding,
    centerX,
    centerY,
  });
}

/** A rectangle capped by two semicircles on its short sides. */
export function pill(width = 2, height = 1, smoothing = 0, centerX = 0, centerY = 0): RoundedPolygon {
  if (!(width > 0 && height > 0)) throw new Error('Pill shapes must have positive width and height');
  const wHalf = width / 2;
  const hHalf = height / 2;
  return RoundedPolygon.fromVertices(
    [
      wHalf + centerX,
      hHalf + centerY,
      -wHalf + centerX,
      hHalf + centerY,
      -wHalf + centerX,
      -hHalf + centerY,
      wHalf + centerX,
      -hHalf + centerY,
    ],
    { rounding: new CornerRounding(Math.min(wHalf, hHalf), smoothing), centerX, centerY },
  );
}

/**
 * A star laid out along a pill outline. `vertexSpacing` 0 spaces the inner vertices on the end caps
 * like those on the straight sides, 1 the outer ones. `startLocation` (0..1) shifts where along the
 * perimeter the outline starts.
 */
export function pillStar(
  options: {
    width?: number;
    height?: number;
    numVerticesPerRadius?: number;
    innerRadiusRatio?: number;
    rounding?: CornerRounding;
    innerRounding?: CornerRounding | null;
    perVertexRounding?: CornerRounding[] | null;
    vertexSpacing?: number;
    startLocation?: number;
    centerX?: number;
    centerY?: number;
  } = {},
): RoundedPolygon {
  const {
    width = 2,
    height = 1,
    numVerticesPerRadius = 8,
    innerRadiusRatio = 0.5,
    rounding = CornerRounding.Unrounded,
    innerRounding,
    vertexSpacing = 0.5,
    startLocation = 0,
    centerX = 0,
    centerY = 0,
  } = options;
  if (!(width > 0 && height > 0)) throw new Error('Pill shapes must have positive width and height');
  if (!(innerRadiusRatio > 0 && innerRadiusRatio <= 1)) throw new Error('innerRadius must be between 0 and 1');

  let pvRounding = options.perVertexRounding;
  if (!pvRounding && innerRounding) {
    pvRounding = Array.from({ length: numVerticesPerRadius }, () => [rounding, innerRounding]).flat();
  }
  return RoundedPolygon.fromVertices(
    pillStarVerticesFromNumVerts(
      numVerticesPerRadius,
      width,
      height,
      innerRadiusRatio,
      vertexSpacing,
      startLocation,
      centerX,
      centerY,
    ),
    { rounding, perVertexRounding: pvRounding, centerX, centerY },
  );
}

function pillStarVerticesFromNumVerts(
  numVerticesPerRadius: number,
  width: number,
  height: number,
  innerRadius: number,
  vertexSpacing: number,
  startLocation: number,
  centerX: number,
  centerY: number,
): number[] {
  // Walk the pill's perimeter in equal steps; each step lands in one of the sections (straight
  // sides or quarter-circle caps), which decides where the vertex goes.
  const endcapRadius = Math.min(width, height);
  const vSegLen = Math.max(height - width, 0);
  const hSegLen = Math.max(width - height, 0);
  const vSegHalf = vSegLen / 2;
  const hSegHalf = hSegLen / 2;
  const circlePerimeter = TwoPi * endcapRadius * interpolate(innerRadius, 1, vertexSpacing);
  const perimeter = 2 * hSegLen + 2 * vSegLen + circlePerimeter;

  // The perimeter distance at which each section starts.
  const sections: number[] = new Array(11).fill(0);
  sections[1] = vSegLen / 2;
  sections[2] = sections[1] + circlePerimeter / 4;
  sections[3] = sections[2] + hSegLen;
  sections[4] = sections[3] + circlePerimeter / 4;
  sections[5] = sections[4] + vSegLen;
  sections[6] = sections[5] + circlePerimeter / 4;
  sections[7] = sections[6] + hSegLen;
  sections[8] = sections[7] + circlePerimeter / 4;
  sections[9] = sections[8] + vSegLen / 2;
  sections[10] = perimeter;

  const tPerVertex = perimeter / (2 * numVerticesPerRadius);
  let inner = false;
  let currSecIndex = 0;
  let secStart = 0;
  let secEnd = sections[1];
  let t = startLocation * perimeter;
  const result: number[] = [];
  const rectBR = new Point(hSegHalf, vSegHalf);
  const rectBL = new Point(-hSegHalf, vSegHalf);
  const rectTL = new Point(-hSegHalf, -vSegHalf);
  const rectTR = new Point(hSegHalf, -vSegHalf);
  for (let i = 0; i < numVerticesPerRadius * 2; i++) {
    const boundedT = t % perimeter;
    if (boundedT < secStart) currSecIndex = 0;
    while (boundedT >= sections[(currSecIndex + 1) % sections.length]) {
      currSecIndex = (currSecIndex + 1) % sections.length;
      secStart = sections[currSecIndex];
      secEnd = sections[(currSecIndex + 1) % sections.length];
    }
    const tInSection = boundedT - secStart;
    const tProportion = tInSection / (secEnd - secStart);

    const currRadius = inner ? endcapRadius * innerRadius : endcapRadius;
    let vertex: Point;
    switch (currSecIndex) {
      case 0:
        vertex = new Point(currRadius, tProportion * vSegHalf);
        break;
      case 1:
        vertex = radialToCartesian(currRadius, (tProportion * Math.PI) / 2).plus(rectBR);
        break;
      case 2:
        vertex = new Point(hSegHalf - tProportion * hSegLen, currRadius);
        break;
      case 3:
        vertex = radialToCartesian(currRadius, Math.PI / 2 + (tProportion * Math.PI) / 2).plus(rectBL);
        break;
      case 4:
        vertex = new Point(-currRadius, vSegHalf - tProportion * vSegLen);
        break;
      case 5:
        vertex = radialToCartesian(currRadius, Math.PI + (tProportion * Math.PI) / 2).plus(rectTL);
        break;
      case 6:
        vertex = new Point(-hSegHalf + tProportion * hSegLen, -currRadius);
        break;
      case 7:
        vertex = radialToCartesian(currRadius, Math.PI * 1.5 + (tProportion * Math.PI) / 2).plus(rectTR);
        break;
      default:
        vertex = new Point(currRadius, -vSegHalf + tProportion * vSegHalf);
    }
    result.push(vertex.x + centerX, vertex.y + centerY);
    t += tPerVertex;
    inner = !inner;
  }
  return result;
}

function starVerticesFromNumVerts(
  numVerticesPerRadius: number,
  radius: number,
  innerRadius: number,
  centerX: number,
  centerY: number,
): number[] {
  const result: number[] = [];
  for (let i = 0; i < numVerticesPerRadius; i++) {
    let vertex = radialToCartesian(radius, (Math.PI / numVerticesPerRadius) * 2 * i);
    result.push(vertex.x + centerX, vertex.y + centerY);
    vertex = radialToCartesian(innerRadius, (Math.PI / numVerticesPerRadius) * (2 * i + 1));
    result.push(vertex.x + centerX, vertex.y + centerY);
  }
  return result;
}
