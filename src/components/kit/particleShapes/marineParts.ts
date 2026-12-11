import genrefData from "../genref-2.json";
import type { ParticleSet, ShapeBuilder } from "./types";
import { logistics } from "./logistics";

const genrefShape: ShapeBuilder = (count: number) => {
  const jsonPositions = (genrefData as { positions: number[] }).positions;
  const out = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const idx = (i * 3) % jsonPositions.length;
    out[i * 3] = jsonPositions[idx];
    out[i * 3 + 1] = jsonPositions[idx + 1];
    out[i * 3 + 2] = jsonPositions[idx + 2];
  }
  return { positions: out, motion: "drift" };
};

export const marineParts: ParticleSet = {
  ...logistics,
  id: "marineParts",
  label: "Marine Parts",
  hero: genrefShape,
  close: genrefShape,
};
