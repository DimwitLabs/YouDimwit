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
// Ported from androidx/graphics/graphics-shapes/src/commonMain/kotlin/androidx/graphics/shapes/Utils.kt

import { Point } from './point';

export function distance(x: number, y: number): number {
  return Math.sqrt(x * x + y * y);
}

export function distanceSquared(x: number, y: number): number {
  return x * x + y * y;
}

export function directionVector(x: number, y: number): Point {
  const d = distance(x, y);
  if (!(d > 0)) throw new Error('Required distance greater than zero');
  return new Point(x / d, y / d);
}

export function directionVectorFromAngle(angleRadians: number): Point {
  return new Point(Math.cos(angleRadians), Math.sin(angleRadians));
}

export const Zero = new Point(0, 0);

export function radialToCartesian(radius: number, angleRadians: number, center: Point = Zero): Point {
  return directionVectorFromAngle(angleRadians).times(radius).plus(center);
}

// Two points closer than this are the same point; roundoff should stay under a pixel.
export const DistanceEpsilon = 1e-4;
export const AngleEpsilon = 1e-6;

export const TwoPi = 2 * Math.PI;

export function square(x: number): number {
  return x * x;
}

export function interpolate(start: number, stop: number, fraction: number): number {
  return (1 - fraction) * start + fraction * stop;
}

/** `num % mod`, but never negative: positiveModulo(-4, 3) is 2. */
export function positiveModulo(num: number, mod: number): number {
  return ((num % mod) + mod) % mod;
}

/** Approximates whether the corner at `current` is convex. */
export function convex(previous: Point, current: Point, next: Point): boolean {
  // Upstream TODO b/369320447: fast, but not reliable.
  return current.minus(previous).clockwise(next.minus(current));
}
