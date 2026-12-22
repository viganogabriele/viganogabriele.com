import { prepareSphere } from "./sphere";

self.onmessage = ({ data: { id, index, size } }: MessageEvent<{ id: number; index: number; size: number }>) => {
  const sphere = prepareSphere(index, size);
  const { texture, colors, uv, lighting } = sphere;
  self.postMessage({ id, sphere }, { transfer: [texture.buffer, colors.buffer, uv.buffer, lighting.buffer] });
};
