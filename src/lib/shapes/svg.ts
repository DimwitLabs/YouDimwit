import type { Cubic } from './graphics/cubic';
import type { Morph } from './graphics/morph';
import type { RoundedPolygon } from './graphics/roundedPolygon';

function cubicsToPath(cubics: Cubic[], size: number): string {
  if (cubics.length === 0) return '';
  const n = (v: number) => String(+(v * size).toFixed(3));
  let d = `M${n(cubics[0].anchor0X)} ${n(cubics[0].anchor0Y)}`;
  for (const c of cubics) {
    d += `C${n(c.control0X)} ${n(c.control0Y)} ${n(c.control1X)} ${n(c.control1Y)} ${n(c.anchor1X)} ${n(c.anchor1Y)}`;
  }
  return d + 'Z';
}

/** An SVG path `d` for a normalized polygon, scaled from the unit square to `size`. */
export function polygonToSvgPath(polygon: RoundedPolygon, size = 100): string {
  return cubicsToPath(polygon.cubics, size);
}

/** An SVG path `d` for a morph between normalized polygons at `progress`, scaled to `size`. */
export function morphToSvgPath(morph: Morph, progress: number, size = 100): string {
  return cubicsToPath(morph.asCubics(progress), size);
}
