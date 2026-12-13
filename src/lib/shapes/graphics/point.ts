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
// Ported from androidx/graphics/graphics-shapes/src/commonMain/kotlin/androidx/graphics/shapes/Point.kt

export type PointTransformer = (x: number, y: number) => readonly [number, number];

export class Point {
  constructor(
    readonly x: number,
    readonly y: number,
  ) {}

  getDistance(): number {
    return Math.sqrt(this.x * this.x + this.y * this.y);
  }

  getDistanceSquared(): number {
    return this.x * this.x + this.y * this.y;
  }

  dotProduct(other: Point): number {
    return this.x * other.x + this.y * other.y;
  }

  dotProductXY(otherX: number, otherY: number): number {
    return this.x * otherX + this.y * otherY;
  }

  /** Whether `other` turns clockwise from this vector (the z of their cross product is positive). */
  clockwise(other: Point): boolean {
    return this.x * other.y - this.y * other.x > 0;
  }

  getDirection(): Point {
    const d = this.getDistance();
    if (!(d > 0)) throw new Error("Can't get the direction of a 0-length vector");
    return this.div(d);
  }

  negate(): Point {
    return new Point(-this.x, -this.y);
  }

  minus(other: Point): Point {
    return new Point(this.x - other.x, this.y - other.y);
  }

  plus(other: Point): Point {
    return new Point(this.x + other.x, this.y + other.y);
  }

  times(operand: number): Point {
    return new Point(this.x * operand, this.y * operand);
  }

  div(operand: number): Point {
    return new Point(this.x / operand, this.y / operand);
  }

  // Lives in Utils.kt upstream; kept here so Point has no import cycle with utils.
  rotate90(): Point {
    return new Point(-this.y, this.x);
  }

  transformed(f: PointTransformer): Point {
    const [x, y] = f(this.x, this.y);
    return new Point(x, y);
  }
}

export function interpolatePoint(start: Point, stop: Point, fraction: number): Point {
  return new Point(
    (1 - fraction) * start.x + fraction * stop.x,
    (1 - fraction) * start.y + fraction * stop.y,
  );
}
