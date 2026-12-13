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
// Ported from androidx/graphics/graphics-shapes/src/commonMain/kotlin/androidx/graphics/shapes/Features.kt

import type { Cubic } from './cubic';
import type { PointTransformer } from './point';

/**
 * A group of cubics that forms an edge or a corner. Morph matches corners to corners of the same
 * concavity and ignores edges.
 */
export abstract class Feature {
  constructor(readonly cubics: Cubic[]) {}

  abstract transformed(f: PointTransformer): Feature;
}

export class Edge extends Feature {
  transformed(f: PointTransformer): Edge {
    return new Edge(this.cubics.map((c) => c.transformed(f)));
  }
}

export class Corner extends Feature {
  constructor(
    cubics: Cubic[],
    readonly convex = true,
  ) {
    super(cubics);
  }

  transformed(f: PointTransformer): Corner {
    return new Corner(
      this.cubics.map((c) => c.transformed(f)),
      this.convex,
    );
  }
}
