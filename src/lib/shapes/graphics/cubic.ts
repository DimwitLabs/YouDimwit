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
// Ported from androidx/graphics/graphics-shapes/src/commonMain/kotlin/androidx/graphics/shapes/Cubic.kt

import { Point, type PointTransformer } from './point';
import { convex, directionVector, distance, DistanceEpsilon, interpolate } from './utils';

/** One cubic Bézier: anchor0, control0, control1, anchor1, flattened as eight numbers. */
export class Cubic {
  readonly points: number[];

  constructor(points: number[] = [0, 0, 0, 0, 0, 0, 0, 0]) {
    if (points.length !== 8) throw new Error('Points array size should be 8');
    this.points = points;
  }

  static of(
    anchor0X: number,
    anchor0Y: number,
    control0X: number,
    control0Y: number,
    control1X: number,
    control1Y: number,
    anchor1X: number,
    anchor1Y: number,
  ): Cubic {
    return new Cubic([anchor0X, anchor0Y, control0X, control0Y, control1X, control1Y, anchor1X, anchor1Y]);
  }

  static fromPoints(anchor0: Point, control0: Point, control1: Point, anchor1: Point): Cubic {
    return Cubic.of(anchor0.x, anchor0.y, control0.x, control0.y, control1.x, control1.y, anchor1.x, anchor1.y);
  }

  get anchor0X(): number {
    return this.points[0];
  }
  get anchor0Y(): number {
    return this.points[1];
  }
  get control0X(): number {
    return this.points[2];
  }
  get control0Y(): number {
    return this.points[3];
  }
  get control1X(): number {
    return this.points[4];
  }
  get control1Y(): number {
    return this.points[5];
  }
  get anchor1X(): number {
    return this.points[6];
  }
  get anchor1Y(): number {
    return this.points[7];
  }

  pointOnCurve(t: number): Point {
    const u = 1 - t;
    return new Point(
      this.anchor0X * (u * u * u) +
        this.control0X * (3 * t * u * u) +
        this.control1X * (3 * t * t * u) +
        this.anchor1X * (t * t * t),
      this.anchor0Y * (u * u * u) +
        this.control0Y * (3 * t * u * u) +
        this.control1Y * (3 * t * t * u) +
        this.anchor1Y * (t * t * t),
    );
  }

  zeroLength(): boolean {
    return (
      Math.abs(this.anchor0X - this.anchor1X) < DistanceEpsilon &&
      Math.abs(this.anchor0Y - this.anchor1Y) < DistanceEpsilon
    );
  }

  convexTo(next: Cubic): boolean {
    return convex(
      new Point(this.anchor0X, this.anchor0Y),
      new Point(this.anchor1X, this.anchor1Y),
      new Point(next.anchor1X, next.anchor1Y),
    );
  }

  /**
   * Fills `bounds` with left, top, right, bottom. `approximate` uses the hull of anchors and
   * controls; otherwise the true extrema are found from the derivative's roots.
   */
  calculateBounds(bounds: number[] = [0, 0, 0, 0], approximate = false): void {
    if (this.zeroLength()) {
      bounds[0] = this.anchor0X;
      bounds[1] = this.anchor0Y;
      bounds[2] = this.anchor0X;
      bounds[3] = this.anchor0Y;
      return;
    }

    let minX = Math.min(this.anchor0X, this.anchor1X);
    let minY = Math.min(this.anchor0Y, this.anchor1Y);
    let maxX = Math.max(this.anchor0X, this.anchor1X);
    let maxY = Math.max(this.anchor0Y, this.anchor1Y);

    if (approximate) {
      bounds[0] = Math.min(minX, Math.min(this.control0X, this.control1X));
      bounds[1] = Math.min(minY, Math.min(this.control0Y, this.control1Y));
      bounds[2] = Math.max(maxX, Math.max(this.control0X, this.control1X));
      bounds[3] = Math.max(maxY, Math.max(this.control0Y, this.control1Y));
      return;
    }

    const inUnit = (t: number) => t >= 0 && t <= 1;
    const takeX = (t: number) => {
      if (!inUnit(t)) return;
      const x = this.pointOnCurve(t).x;
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
    };
    const takeY = (t: number) => {
      if (!inUnit(t)) return;
      const y = this.pointOnCurve(t).y;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
    };

    // The derivative is a quadratic Bézier; its roots are the extrema.
    const xa = -this.anchor0X + 3 * this.control0X - 3 * this.control1X + this.anchor1X;
    const xb = 2 * this.anchor0X - 4 * this.control0X + 2 * this.control1X;
    const xc = -this.anchor0X + this.control0X;
    if (Math.abs(xa) < DistanceEpsilon) {
      // Muller's method finds the single root when a is 0.
      if (xb !== 0) takeX((2 * xc) / (-2 * xb));
    } else {
      const xs = xb * xb - 4 * xa * xc;
      if (xs >= 0) {
        takeX((-xb + Math.sqrt(xs)) / (2 * xa));
        takeX((-xb - Math.sqrt(xs)) / (2 * xa));
      }
    }

    const ya = -this.anchor0Y + 3 * this.control0Y - 3 * this.control1Y + this.anchor1Y;
    const yb = 2 * this.anchor0Y - 4 * this.control0Y + 2 * this.control1Y;
    const yc = -this.anchor0Y + this.control0Y;
    if (Math.abs(ya) < DistanceEpsilon) {
      if (yb !== 0) takeY((2 * yc) / (-2 * yb));
    } else {
      const ys = yb * yb - 4 * ya * yc;
      if (ys >= 0) {
        takeY((-yb + Math.sqrt(ys)) / (2 * ya));
        takeY((-yb - Math.sqrt(ys)) / (2 * ya));
      }
    }

    bounds[0] = minX;
    bounds[1] = minY;
    bounds[2] = maxX;
    bounds[3] = maxY;
  }

  /** Splits the curve at parameter `t` (de Casteljau). */
  split(t: number): [Cubic, Cubic] {
    const u = 1 - t;
    const p = this.pointOnCurve(t);
    return [
      Cubic.of(
        this.anchor0X,
        this.anchor0Y,
        this.anchor0X * u + this.control0X * t,
        this.anchor0Y * u + this.control0Y * t,
        this.anchor0X * (u * u) + this.control0X * (2 * u * t) + this.control1X * (t * t),
        this.anchor0Y * (u * u) + this.control0Y * (2 * u * t) + this.control1Y * (t * t),
        p.x,
        p.y,
      ),
      Cubic.of(
        p.x,
        p.y,
        this.control0X * (u * u) + this.control1X * (2 * u * t) + this.anchor1X * (t * t),
        this.control0Y * (u * u) + this.control1Y * (2 * u * t) + this.anchor1Y * (t * t),
        this.control1X * u + this.anchor1X * t,
        this.control1Y * u + this.anchor1Y * t,
        this.anchor1X,
        this.anchor1Y,
      ),
    ];
  }

  reverse(): Cubic {
    return Cubic.of(
      this.anchor1X,
      this.anchor1Y,
      this.control1X,
      this.control1Y,
      this.control0X,
      this.control0Y,
      this.anchor0X,
      this.anchor0Y,
    );
  }

  plus(o: Cubic): Cubic {
    return new Cubic(this.points.map((v, i) => v + o.points[i]));
  }

  times(x: number): Cubic {
    return new Cubic(this.points.map((v) => v * x));
  }

  div(x: number): Cubic {
    return this.times(1 / x);
  }

  transformed(f: PointTransformer): Cubic {
    const out: number[] = [];
    for (let i = 0; i < 8; i += 2) {
      const [x, y] = f(this.points[i], this.points[i + 1]);
      out.push(x, y);
    }
    return new Cubic(out);
  }

  /** A straight line, with the controls a third of the way from each anchor. */
  static straightLine(x0: number, y0: number, x1: number, y1: number): Cubic {
    return Cubic.of(
      x0,
      y0,
      interpolate(x0, x1, 1 / 3),
      interpolate(y0, y1, 1 / 3),
      interpolate(x0, x1, 2 / 3),
      interpolate(y0, y1, 2 / 3),
      x1,
      y1,
    );
  }

  /**
   * Approximates the shorter circular arc from (x0, y0) to (x1, y1) around the center; both
   * anchors should be equidistant from it. Arcs over 180 degrees need more than one cubic.
   */
  static circularArc(centerX: number, centerY: number, x0: number, y0: number, x1: number, y1: number): Cubic {
    const p0d = directionVector(x0 - centerX, y0 - centerY);
    const p1d = directionVector(x1 - centerX, y1 - centerY);
    const rotatedP0 = p0d.rotate90();
    const rotatedP1 = p1d.rotate90();
    const clockwise = rotatedP0.dotProductXY(x1 - centerX, y1 - centerY) >= 0;
    const cosa = p0d.dotProduct(p1d);
    // p0 ~= p1
    if (cosa > 0.999) return Cubic.straightLine(x0, y0, x1, y1);
    const k =
      (((distance(x0 - centerX, y0 - centerY) * 4) / 3) *
        (Math.sqrt(2 * (1 - cosa)) - Math.sqrt(1 - cosa * cosa))) /
      (1 - cosa) *
      (clockwise ? 1 : -1);
    return Cubic.of(
      x0,
      y0,
      x0 + rotatedP0.x * k,
      y0 + rotatedP0.y * k,
      x1 - rotatedP1.x * k,
      y1 - rotatedP1.y * k,
      x1,
      y1,
    );
  }

  static empty(x0: number, y0: number): Cubic {
    return Cubic.of(x0, y0, x0, y0, x0, y0, x0, y0);
  }
}
