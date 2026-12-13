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
// Ported from androidx/graphics/graphics-shapes/src/commonMain/kotlin/androidx/graphics/shapes/RoundedPolygon.kt

import { CornerRounding } from './cornerRounding';
import { Cubic } from './cubic';
import { Corner, Edge, type Feature } from './features';
import { interpolatePoint, Point, type PointTransformer } from './point';
import { convex, directionVector, distance, distanceSquared, DistanceEpsilon, radialToCartesian, square } from './utils';

export interface VerticesOptions {
  rounding?: CornerRounding;
  /** One rounding per vertex; overrides `rounding`. */
  perVertexRounding?: CornerRounding[] | null;
  /** Defaults to the average of the vertices when either coordinate is missing. */
  centerX?: number;
  centerY?: number;
}

export interface NumVerticesOptions {
  radius?: number;
  centerX?: number;
  centerY?: number;
  rounding?: CornerRounding;
  perVertexRounding?: CornerRounding[] | null;
}

/** A closed outline of cubics, grouped into corner and edge features. */
export class RoundedPolygon {
  readonly cubics: Cubic[];

  constructor(
    readonly features: Feature[],
    readonly center: Point,
  ) {
    this.cubics = buildCubics(features, center);
    let prevCubic = this.cubics[this.cubics.length - 1];
    for (const cubic of this.cubics) {
      if (
        Math.abs(cubic.anchor0X - prevCubic.anchor1X) > DistanceEpsilon ||
        Math.abs(cubic.anchor0Y - prevCubic.anchor1Y) > DistanceEpsilon
      ) {
        throw new Error(
          'RoundedPolygon must be contiguous, with the anchor points of all curves matching the anchor points of the preceding and succeeding cubics',
        );
      }
      prevCubic = cubic;
    }
  }

  get centerX(): number {
    return this.center.x;
  }

  get centerY(): number {
    return this.center.y;
  }

  transformed(f: PointTransformer): RoundedPolygon {
    return new RoundedPolygon(
      this.features.map((feature) => feature.transformed(f)),
      this.center.transformed(f),
    );
  }

  /** Moves and scales the shape to fit the (0, 0)-(1, 1) square, centred along the shorter side. */
  normalized(): RoundedPolygon {
    const bounds = this.calculateBounds();
    const width = bounds[2] - bounds[0];
    const height = bounds[3] - bounds[1];
    const side = Math.max(width, height);
    const offsetX = (side - width) / 2 - bounds[0];
    const offsetY = (side - height) / 2 - bounds[1];
    return this.transformed((x, y) => [(x + offsetX) / side, (y + offsetY) / side]);
  }

  /** A square around the center that holds the shape in any rotation. */
  calculateMaxBounds(bounds: number[] = [0, 0, 0, 0]): number[] {
    let maxDistSquared = 0;
    for (const cubic of this.cubics) {
      const anchorDistance = distanceSquared(cubic.anchor0X - this.centerX, cubic.anchor0Y - this.centerY);
      const middlePoint = cubic.pointOnCurve(0.5);
      const middleDistance = distanceSquared(middlePoint.x - this.centerX, middlePoint.y - this.centerY);
      maxDistSquared = Math.max(maxDistSquared, Math.max(anchorDistance, middleDistance));
    }
    const d = Math.sqrt(maxDistSquared);
    bounds[0] = this.centerX - d;
    bounds[1] = this.centerY - d;
    bounds[2] = this.centerX + d;
    bounds[3] = this.centerY + d;
    return bounds;
  }

  /** Left, top, right, bottom. `approximate` uses the hull of anchors and control points. */
  calculateBounds(bounds: number[] = [0, 0, 0, 0], approximate = true): number[] {
    // Upstream seeds max with Float.MIN_VALUE (smallest positive), wrong for all-negative shapes.
    let minX = Infinity;
    let minY = Infinity;
    let maxX = -Infinity;
    let maxY = -Infinity;
    for (const cubic of this.cubics) {
      cubic.calculateBounds(bounds, approximate);
      minX = Math.min(minX, bounds[0]);
      minY = Math.min(minY, bounds[1]);
      maxX = Math.max(maxX, bounds[2]);
      maxY = Math.max(maxY, bounds[3]);
    }
    bounds[0] = minX;
    bounds[1] = minY;
    bounds[2] = maxX;
    bounds[3] = maxY;
    return bounds;
  }

  /** A regular polygon with its vertices on a circle of `radius`, the first one on the +x axis. */
  static fromNumVertices(numVertices: number, options: NumVerticesOptions = {}): RoundedPolygon {
    const { radius = 1, centerX = 0, centerY = 0, rounding, perVertexRounding } = options;
    return RoundedPolygon.fromVertices(verticesFromNumVerts(numVertices, radius, centerX, centerY), {
      rounding,
      perVertexRounding,
      centerX,
      centerY,
    });
  }

  /** A polygon through `vertices` (flattened x, y pairs, in outline order), rounded per vertex. */
  static fromVertices(vertices: number[], options: VerticesOptions = {}): RoundedPolygon {
    const { rounding = CornerRounding.Unrounded, perVertexRounding, centerX, centerY } = options;
    if (vertices.length < 6) throw new Error('Polygons must have at least 3 vertices');
    if (vertices.length % 2 === 1) throw new Error('The vertices array should have even size');
    if (perVertexRounding && perVertexRounding.length * 2 !== vertices.length) {
      throw new Error(
        'perVertexRounding list should be either null or the same size as the number of vertices (vertices.size / 2)',
      );
    }
    const n = vertices.length / 2;
    const vertex = (i: number) => new Point(vertices[i * 2], vertices[i * 2 + 1]);
    const roundedCorners: RoundedCorner[] = [];
    for (let i = 0; i < n; i++) {
      roundedCorners.push(
        new RoundedCorner(vertex((i + n - 1) % n), vertex(i), vertex((i + 1) % n), perVertexRounding?.[i] ?? rounding),
      );
    }

    // Per side: how much of the round cut and of the smoothing cut both its corners can have.
    // Rounding gets the space first; smoothing gets what is left.
    const cutAdjusts: [number, number][] = [];
    for (let ix = 0; ix < n; ix++) {
      const next = (ix + 1) % n;
      const expectedRoundCut = roundedCorners[ix].expectedRoundCut + roundedCorners[next].expectedRoundCut;
      const expectedCut = roundedCorners[ix].expectedCut + roundedCorners[next].expectedCut;
      const sideSize = distance(vertices[ix * 2] - vertices[next * 2], vertices[ix * 2 + 1] - vertices[next * 2 + 1]);
      if (expectedRoundCut > sideSize) cutAdjusts.push([sideSize / expectedRoundCut, 0]);
      else if (expectedCut > sideSize) cutAdjusts.push([1, (sideSize - expectedRoundCut) / (expectedCut - expectedRoundCut)]);
      else cutAdjusts.push([1, 1]);
    }

    const corners: Cubic[][] = [];
    for (let i = 0; i < n; i++) {
      // allowedCuts[0] is for the side from the previous corner, [1] for the side to the next.
      const allowedCuts: number[] = [];
      for (let delta = 0; delta <= 1; delta++) {
        const [roundCutRatio, cutRatio] = cutAdjusts[(i + n - 1 + delta) % n];
        allowedCuts.push(
          roundedCorners[i].expectedRoundCut * roundCutRatio +
            (roundedCorners[i].expectedCut - roundedCorners[i].expectedRoundCut) * cutRatio,
        );
      }
      corners.push(roundedCorners[i].getCubics(allowedCuts[0], allowedCuts[1]));
    }

    const features: Feature[] = [];
    for (let i = 0; i < n; i++) {
      const isConvex = convex(vertex((i + n - 1) % n), vertex(i), vertex((i + 1) % n));
      features.push(new Corner(corners[i], isConvex));
      const end = corners[i][corners[i].length - 1];
      const nextStart = corners[(i + 1) % n][0];
      features.push(new Edge([Cubic.straightLine(end.anchor1X, end.anchor1Y, nextStart.anchor0X, nextStart.anchor0Y)]));
    }

    const center =
      centerX === undefined || centerY === undefined ? calculateCenter(vertices) : new Point(centerX, centerY);
    return new RoundedPolygon(features, center);
  }

  /** A polygon from explicit features; the center defaults to the average of the cubic anchors. */
  static fromFeatures(features: Feature[], centerX = NaN, centerY = NaN): RoundedPolygon {
    if (features.length < 2) throw new Error('Polygons must have at least 2 features');
    const vertices: number[] = [];
    for (const feature of features) {
      for (const cubic of feature.cubics) vertices.push(cubic.anchor0X, cubic.anchor0Y);
    }
    const cX = Number.isNaN(centerX) ? calculateCenter(vertices).x : centerX;
    const cY = Number.isNaN(centerY) ? calculateCenter(vertices).y : centerY;
    return new RoundedPolygon(features, new Point(cX, cY));
  }
}

function buildCubics(features: Feature[], center: Point): Cubic[] {
  const out: Cubic[] = [];
  // Ending on the exact first anchor avoids rendering artifacts from a tiny gap.
  let firstCubic: Cubic | null = null;
  let lastCubic: Cubic | null = null;
  let firstFeatureSplitStart: Cubic[] | null = null;
  let firstFeatureSplitEnd: Cubic[] | null = null;
  // Start mid-way through the first corner's arc.
  if (features.length > 0 && features[0].cubics.length === 3) {
    const [start, end] = features[0].cubics[1].split(0.5);
    firstFeatureSplitStart = [features[0].cubics[0], start];
    firstFeatureSplitEnd = [end, features[0].cubics[2]];
  }
  for (let i = 0; i <= features.length; i++) {
    let featureCubics: Cubic[];
    if (i === 0 && firstFeatureSplitEnd) featureCubics = firstFeatureSplitEnd;
    else if (i === features.length) {
      if (!firstFeatureSplitStart) break;
      featureCubics = firstFeatureSplitStart;
    } else featureCubics = features[i].cubics;

    for (const cubic of featureCubics) {
      if (!cubic.zeroLength()) {
        if (lastCubic) out.push(lastCubic);
        lastCubic = cubic;
        if (!firstCubic) firstCubic = cubic;
      } else if (lastCubic) {
        // Dropping several near-empty curves in a row can add up to a visible gap, so the last
        // kept cubic always takes the latest anchor.
        lastCubic = new Cubic([...lastCubic.points]);
        lastCubic.points[6] = cubic.anchor1X;
        lastCubic.points[7] = cubic.anchor1Y;
      }
    }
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
  } else {
    out.push(Cubic.empty(center.x, center.y));
  }
  return out;
}

export function calculateCenter(vertices: number[]): Point {
  let cumulativeX = 0;
  let cumulativeY = 0;
  for (let i = 0; i < vertices.length; i += 2) {
    cumulativeX += vertices[i];
    cumulativeY += vertices[i + 1];
  }
  const n = vertices.length / 2;
  return new Point(cumulativeX / n, cumulativeY / n);
}

/**
 * One vertex `p1` between `p0` and `p2`. Built in two steps: first it says how much of each side
 * it wants to cut, then `getCubics` is told how much it may cut.
 */
class RoundedCorner {
  readonly d1: Point;
  readonly d2: Point;
  readonly cornerRadius: number;
  readonly smoothing: number;
  readonly cosAngle: number;
  readonly sinAngle: number;
  readonly expectedRoundCut: number;

  constructor(
    readonly p0: Point,
    readonly p1: Point,
    readonly p2: Point,
    rounding: CornerRounding,
  ) {
    const v01 = p0.minus(p1);
    const v21 = p2.minus(p1);
    const d01 = v01.getDistance();
    const d21 = v21.getDistance();
    if (d01 > 0 && d21 > 0) {
      this.d1 = v01.div(d01);
      this.d2 = v21.div(d21);
      this.cornerRadius = rounding.radius;
      this.smoothing = rounding.smoothing;
      this.cosAngle = this.d1.dotProduct(this.d2);
      this.sinAngle = Math.sqrt(1 - square(this.cosAngle));
      // tan(A/2) = sinA / (1 + cosA), and tan(A/2) = radius / cut.
      this.expectedRoundCut = this.sinAngle > 1e-3 ? (this.cornerRadius * (this.cosAngle + 1)) / this.sinAngle : 0;
    } else {
      this.d1 = new Point(0, 0);
      this.d2 = new Point(0, 0);
      this.cornerRadius = 0;
      this.smoothing = 0;
      this.cosAngle = 0;
      this.sinAngle = 0;
      this.expectedRoundCut = 0;
    }
  }

  // Smoothing 0 cuts the same as expectedRoundCut; 1 doubles it.
  get expectedCut(): number {
    return (1 + this.smoothing) * this.expectedRoundCut;
  }

  getCubics(allowedCut0: number, allowedCut1: number = allowedCut0): Cubic[] {
    // The smaller cut sets the radius; extra room on one side goes to smoothing.
    const allowedCut = Math.min(allowedCut0, allowedCut1);
    if (this.expectedRoundCut < DistanceEpsilon || allowedCut < DistanceEpsilon || this.cornerRadius < DistanceEpsilon) {
      return [Cubic.straightLine(this.p1.x, this.p1.y, this.p1.x, this.p1.y)];
    }
    const actualRoundCut = Math.min(allowedCut, this.expectedRoundCut);
    const actualSmoothing0 = this.calculateActualSmoothingValue(allowedCut0);
    const actualSmoothing1 = this.calculateActualSmoothingValue(allowedCut1);
    const actualR = (this.cornerRadius * actualRoundCut) / this.expectedRoundCut;
    const centerDistance = Math.sqrt(square(actualR) + square(actualRoundCut));
    const center = this.p1.plus(this.d1.plus(this.d2).div(2).getDirection().times(centerDistance));
    const circleIntersection0 = this.p1.plus(this.d1.times(actualRoundCut));
    const circleIntersection2 = this.p1.plus(this.d2.times(actualRoundCut));
    const flanking0 = computeFlankingCurve(
      actualRoundCut,
      actualSmoothing0,
      this.p1,
      this.p0,
      circleIntersection0,
      circleIntersection2,
      center,
      actualR,
    );
    const flanking2 = computeFlankingCurve(
      actualRoundCut,
      actualSmoothing1,
      this.p1,
      this.p2,
      circleIntersection2,
      circleIntersection0,
      center,
      actualR,
    ).reverse();
    return [
      flanking0,
      Cubic.circularArc(center.x, center.y, flanking0.anchor1X, flanking0.anchor1Y, flanking2.anchor0X, flanking2.anchor0Y),
      flanking2,
    ];
  }

  private calculateActualSmoothingValue(allowedCut: number): number {
    if (allowedCut > this.expectedCut) return this.smoothing;
    if (allowedCut > this.expectedRoundCut) {
      return (this.smoothing * (allowedCut - this.expectedRoundCut)) / (this.expectedCut - this.expectedRoundCut);
    }
    return 0;
  }
}

/**
 * The flanking Bézier from the (cut) straight side into the (cut) circular arc of a corner,
 * starting on the side and ending on the circle.
 */
function computeFlankingCurve(
  actualRoundCut: number,
  actualSmoothingValues: number,
  corner: Point,
  sideStart: Point,
  circleSegmentIntersection: Point,
  otherCircleSegmentIntersection: Point,
  circleCenter: Point,
  actualR: number,
): Cubic {
  const sideDirection = sideStart.minus(corner).getDirection();
  const curveStart = corner.plus(sideDirection.times(actualRoundCut * (1 + actualSmoothingValues)));
  // Cuts a part of the arc proportional to the smoothing: all of it at 0, none at 1.
  const p = interpolatePoint(
    circleSegmentIntersection,
    circleSegmentIntersection.plus(otherCircleSegmentIntersection).div(2),
    actualSmoothingValues,
  );
  const curveEnd = circleCenter.plus(directionVector(p.x - circleCenter.x, p.y - circleCenter.y).times(actualR));
  // The control on the arc side is where the circle's tangent at curveEnd meets the side.
  const circleTangent = curveEnd.minus(circleCenter).rotate90();
  const anchorEnd = lineIntersection(sideStart, sideDirection, curveEnd, circleTangent) ?? circleSegmentIntersection;
  // 2/3 seems to come from design tools (upstream's note).
  const anchorStart = curveStart.plus(anchorEnd.times(2)).div(3);
  return Cubic.fromPoints(curveStart, anchorStart, anchorEnd, curveEnd);
}

/** Where the lines p0 + k·d0 and p1 + k·d1 meet, or null if they (nearly) don't. */
function lineIntersection(p0: Point, d0: Point, p1: Point, d1: Point): Point | null {
  const rotatedD1 = d1.rotate90();
  const den = d0.dotProduct(rotatedD1);
  if (Math.abs(den) < DistanceEpsilon) return null;
  const num = p1.minus(p0).dotProduct(rotatedD1);
  // Same as abs(den / num) < DistanceEpsilon, without the division.
  if (Math.abs(den) < DistanceEpsilon * Math.abs(num)) return null;
  return p0.plus(d0.times(num / den));
}

function verticesFromNumVerts(numVertices: number, radius: number, centerX: number, centerY: number): number[] {
  const result: number[] = [];
  for (let i = 0; i < numVertices; i++) {
    const vertex = radialToCartesian(radius, (Math.PI / numVertices) * 2 * i).plus(new Point(centerX, centerY));
    result.push(vertex.x, vertex.y);
  }
  return result;
}
