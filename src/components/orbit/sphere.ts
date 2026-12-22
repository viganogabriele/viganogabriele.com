import { randomSequence, worlds } from "./worlds";

const { floor, sqrt, sin, asin, atan2, PI, max, min } = Math;
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const fade = (t: number) => t * t * (3 - 2 * t);
let lattice: Float32Array;

// Periodic longitude makes the cloud bands continuous across the meridian.
function noise(x: number, y: number, period: number) {
  const i = floor(x), j = floor(y);
  const a = i & (period - 1), b = (i + 1) & (period - 1);
  const c = (j & 255) * 256, d = ((j + 1) & 255) * 256;
  const u = fade(x - i);
  return mix(mix(lattice[c+a], lattice[c+b], u), mix(lattice[d+a], lattice[d+b], u), fade(y - j));
}

function surface(index: number, width: number) {
  lattice ??= Float32Array.from({ length: 65536 }, randomSequence(77));
  const map = new Uint8Array(width * width / 2);
  const gas = worlds[index].ring > 0;
  for (let i = 0; i < map.length; i++) {
    const x = (i % width) / width, y = floor(i / width) / width + index * 2;
    const bend = noise(x * 8, y * 18, 8) * .035 + noise(x * 16, y * 46, 16) * .01;
    const v = y + bend + .004 * noise(x * 64, y * 100, 64);
    let density = 0;
    for (let n = 4; n <= 256; n *= 2) {
      density += (noise(x * n, v * n * (gas ? 6 : 1.6), n) - .5) / sqrt(n);
    }
    const bands = gas ? .12 * sin(v * 170) + .05 * sin(v * 630) : 0;
    map[i] = min(255, max(0, 255 * (.49 + density * 1.6 + bands)));
  }
  return map;
}

// Orthographic sphere rasterizer. Geometry, Lambert shading and the atmosphere
// are fixed in camera space. Only the texture longitude changes during spin.
export function prepareSphere(index: number, size: number) {
  const width = size > 300 ? 1024 : size > 128 ? 512 : 128;
  const texture = surface(index, width);
  const palette = worlds[index].colors.map(hex => [1,3,5].map(i => parseInt(hex.slice(i,i+2),16)));
  // Thumbnails need fewer light levels. Keep all 256 texture values.
  const shift = size <= 128 ? 3 : 0;
  const colors = new Uint32Array((256 >> shift) * 256);
  for (let i = 0; i < colors.length; i++) {
    const value = (i & 255) / 85.01, band = floor(value);
    const light = ((i >> 8) << shift) / 180;
    let color = 255 << 24;
    for (let c = 0; c < 3; c++) {
      const base = mix(palette[band][c], palette[band+1][c], value - band);
      const channel = [5,7,23][c] + base * light + max(0, light - .96) * 220;
      color |= min(255, channel) << (8 * c);
    }
    colors[i] = color;
  }
  const uv = new Uint32Array(size * size);
  const lighting = new Uint16Array(size * size);
  for (let i = 0; i < size * size; i++) {
    const x = ((i % size) + .5) * 2 / size - 1;
    const y = (floor(i / size) + .5) * 2 / size - 1;
    const depth = 1 - x*x - y*y;
    if (depth <= 0) continue;
    const z = sqrt(depth);
    const u = .5 + atan2(x, z) / (2 * PI);
    const v = .25 + asin(y) / (2 * PI);
    uv[i] = floor(v * width) * width + floor(u * width);
    const sun = -.54 * x - .79 * y + .24 * z;
    const rim = (1 - z) ** 3;
    const light = .028 + max(0, sun + .08) ** .82 + rim * (.24 + max(0, sun));
    lighting[i] = (min(255, floor(180 * light)) >> shift) << 8;
  }
  return { size, width, texture, colors, uv, lighting };
}

export type SphereData = ReturnType<typeof prepareSphere>;

export function makeSphere({ size, width, texture, colors, uv, lighting }: SphereData) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const image = ctx.createImageData(size, size);
  const pixels = new Uint32Array(image.data.buffer);
  let previous = -1;
  return (angle: number) => {
    const offset = floor(width * angle / (2 * PI)) & (width - 1);
    if (offset !== previous) {
      for (let i = 0; i < size * size; i++) {
        const pos = uv[i];
        if (!pos) continue;
        const sample = (pos & -width) | ((pos + offset) & (width - 1));
        pixels[i] = colors[lighting[i] + texture[sample]];
      }
      ctx.putImageData(image, 0, 0);
      previous = offset;
    }
    return canvas;
  };
}
