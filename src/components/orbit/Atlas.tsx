import { useEffect, useRef, useState } from "react";
import "./map.css";
import { X } from "lucide-react";
import { useMotionProfile } from "../../hooks/useMotionProfile";
import Planet from "./Planet";
import { randomSequence, worlds } from "./worlds";

function Starfield() {
  const ref = useRef<HTMLCanvasElement>(null);
  const { level, saveData } = useMotionProfile();
  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const rand = randomSequence(175);
    const stars = Array.from({ length: level === "full" ? 860 : 370 }, () =>
      ({ x: rand(), y: rand(), z: rand() ** 3, tint: rand() }));
    let frame = 0;
    function render() {
      if (!ctx) return;
      frame = 0;
      const w = canvas.width, h = canvas.height, offset = window.scrollY;
      ctx.clearRect(0, 0, w, h);
      for (const { x, y, z, tint } of stars) {
        const px = x * w, py = ((y * h - offset * (.025 + .18 * z)) % h + h) % h;
        const r = .55 + z * 1.4;
        ctx.fillStyle = tint > .75 ? "#abbfff" : "#f2f5ff";
        ctx.globalAlpha = .22 + z * .65;
        ctx.fillRect(px, py, r, r);
        if (z > .96) {
          ctx.globalAlpha = .33;
          ctx.fillRect(px-3,py+.5,8,1);
          ctx.fillRect(px+.5,py-4,1,10);
        }
      }
    }
    function resize() {
      if (canvas.width === innerWidth && canvas.height === innerHeight) return;
      cancelAnimationFrame(frame);
      canvas.width = innerWidth;
      canvas.height = innerHeight;
      render();
    }
    function scroll() {
      if (!frame) frame = requestAnimationFrame(render);
    }
    resize();
    window.addEventListener("resize", resize);
    if (level !== "static" && !saveData) window.addEventListener("scroll", scroll);
    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", scroll);
      cancelAnimationFrame(frame);
    };
  }, [level, saveData]);
  return <canvas data-starfield ref={ref} aria-hidden="true" className="orbit-sky" />;
}

export default function Atlas({ open, onClose, onNavigate }: { open: boolean; onClose: () => void; onNavigate: (target: string) => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState(0);
  // A click can precede this lazy module. Honor it once the dialog mounts.
  useEffect(() => {
    if (open && dialog.current && !dialog.current.open) dialog.current.showModal();
  }, [open]);
  // The location indicator is only read in the map. Avoid measuring all
  // eight section bounds on every scroll while the dialog is closed.
  function locate() {
    if (!dialog.current?.open) return;
    const probe = innerHeight * .42;
    setActive(Math.max(0, worlds.findLastIndex(({ id }) =>
      (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) < probe)));
  }
  return <>
    <Starfield />
    <dialog onClose={onClose} onToggle={locate} ref={dialog} className="orbit-map" aria-labelledby="orbit-title">
      <div className="flex items-center justify-between border-b border-white/15 pb-4">
        <h2 id="orbit-title" className="text-2xl tracking-tight">Orbit map</h2>
        <button className="grid size-11 place-items-center border border-white/20" aria-label="Close orbit map" onClick={() => dialog.current?.close()}><X size={18} /></button>
      </div>
      <div className="orbit-destinations">
        {worlds.map(({ id, label, colors }, index) =>
          <button key={id} aria-current={index === active ? "location" : undefined} onClick={() => {
            dialog.current?.close();
            onNavigate(index ? "#" + id : "body");
          }}>
            <Planet compact index={index} />
            <span style={{ color: colors[2] }}>0{index}</span> {label}
          </button>)}
      </div>
    </dialog>
  </>;
}
