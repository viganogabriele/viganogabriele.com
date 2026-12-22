import { AnimatePresence, m } from "framer-motion";
import { ArrowUpRight, Box, Orbit, Mail, Menu, Power, X } from "lucide-react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import logo from "../../assets/logo-dark-small.webp";
import { navItems } from "../../data/nav";
import { profile } from "../../data/profile";
import { useMotionProfile } from "../../hooks/useMotionProfile";
import { cn } from "../../lib/cn";
import { dur, ease } from "../../lib/motion";
import { onViewportWidthChange } from "../../lib/viewport";

export function Navbar({ openAtlas, spatial, toggleSpatial, onNavigate, systemActive, onToggleSystem }: { openAtlas: () => void; spatial: boolean; toggleSpatial: () => void; onNavigate: (target: string) => void; systemActive: boolean; onToggleSystem: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#about");
  const { level, saveData, canUsePointerEffects, prefersReducedMotion: reduced } = useMotionProfile();
  const warmOrbit = () => {
    if (!spatial && !saveData) void import("../orbit/Atlas").catch(() => {});
  };
  const navRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    // One scroll listener for both jobs. The panel-tint threshold used to run
    // on its own unthrottled listener, so every scroll event triggered two
    // separate handlers — one of them setting state straight from the event.
    // Both now land in the same rAF, which also keeps the getBoundingClientRect
    // reads below to at most one batch per frame.
    //
    // Active-section detection is scroll-based rather than an
    // IntersectionObserver: thresholds miss updates between crossings on tall
    // sections. Route items (e.g. CV) aren't hashes and have no section.
    // A section can belong to an entry it isn't the anchor of — see the
    // `sections` lists in data/nav.ts — so the winner resolves to its owner
    // rather than to its own id.
    const tracked = navItems.flatMap((item) =>
      (item.sections ?? []).flatMap((id) => {
        const node = document.getElementById(id);
        return node ? [{ node, href: item.href }] : [];
      }),
    );
    let raf = 0;
    const check = () => {
      raf = 0;
      setScrolled(window.scrollY > 36);
      if (!tracked.length) return;
      const probe = window.innerHeight * 0.32; // line 32% down the viewport
      let winner: string | null = null;
      let bestTop = -Infinity;
      for (const { node, href } of tracked) {
        const rect = node.getBoundingClientRect();
        if (rect.top <= probe && rect.bottom >= probe && rect.top > bestTop) {
          bestTop = rect.top;
          winner = href;
        }
      }
      if (winner) setActive(winner);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    const removeResizeListener = onViewportWidthChange(onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      removeResizeListener();
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);
  useLayoutEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const firstLink = navRef.current?.querySelector<HTMLElement>("#mobile-navigation a");
    firstLink?.focus({ preventScroll: true });
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus({ preventScroll: true });
        return;
      }
      if (event.key !== "Tab") return;
      const focusable = Array.from(navRef.current?.querySelectorAll<HTMLElement>("button, a[href]") ?? []).filter((node) => !node.hasAttribute("disabled"));
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
      if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!navRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onResize = () => { if (window.innerWidth >= 1024) setOpen(false); };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("resize", onResize, { passive: true });
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);
  const go = (event: React.MouseEvent<HTMLElement>, target: string) => {
    // Only real links have a native modified-click behaviour (new tab, etc.) to defer to.
    if (event.currentTarget instanceof HTMLAnchorElement && (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)) return;
    event.preventDefault();
    // Release the mobile menu's scroll lock synchronously, before the smooth
    // scroll kicks off below — otherwise it starts while the body is still
    // `overflow: hidden` (the effect's cleanup only unlocks it a tick later)
    // and the unlock lands mid-animation as a visible stutter.
    if (open) document.body.style.overflow = "";
    setOpen(false); setActive(target);
    onNavigate(target);
  };
  // backdrop-filter forces the browser to re-sample everything scrolling
  // underneath this fixed bar on every frame — proven (profiled under CPU
  // throttling) to be a major source of mobile scroll jank. Touch devices
  // get the same opaque, blur-free treatment already used for lite/Telegram.
  // The shared profile treats a real touch screen as authoritative over media
  // queries: Brave in desktop mode and in-app webviews can report hover support
  // on phones, which otherwise leaves the blur on exactly where it hurts most.
  const noBlur = level !== "full" || !canUsePointerEffects;
  const glass = noBlur ? "rgba(8,11,22,0.94)" : scrolled ? "rgba(8,11,22,0.78)" : "rgba(8,11,22,0.52)";
  return <>
    <m.nav ref={navRef} aria-label="Primary navigation" initial={reduced ? false : { y: -36, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.7, ease: ease.cinematic, delay: 0.12 }} className="safe-nav fixed left-1/2 top-3 z-[60] w-[calc(100%-1.25rem)] max-w-6xl -translate-x-1/2 sm:top-6 sm:w-[calc(100%-2rem)]">
      <div className="nav-panel border border-white/[0.09] px-2 py-1.5 sm:px-4 sm:py-2" style={{ background: glass, backdropFilter: noBlur ? "none" : "blur(22px)", WebkitBackdropFilter: noBlur ? "none" : "blur(22px)" }}>
        <div className="flex items-center justify-between gap-3">
          <button type="button" onClick={(event) => go(event, "body")} data-cursor="hover" className="flex h-11 w-11 items-center justify-center transition-colors hover:bg-white/[0.07]" aria-label="Back to top"><img src={logo} alt="Gabriele Viganò" width="160" height="134" className="h-5 w-auto invert" /></button>
          <div className="hidden items-center gap-1 lg:flex">{navItems.map((item) => item.href.startsWith("#")
            ? <a key={item.href} href={item.href} onClick={(event) => go(event, item.href)} data-cursor="hover" aria-current={active === item.href ? "location" : undefined} className={cn("nav-link relative px-2 xl:px-3 py-2 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors", active === item.href ? "text-white" : "text-zinc-500 hover:text-zinc-200")}><span className={cn("absolute bottom-0 left-3 right-3 h-px bg-accent transition-opacity", active === item.href ? "opacity-100" : "opacity-0")} />{item.label}</a>
            /* A route, not a section: the arrow marks it as somewhere the reader
               leaves this page for. Decorative, so the link is still named
               exactly by its label. */
            : <Link key={item.href} to={item.href} onClick={() => setOpen(false)} data-cursor="hover" className="relative inline-flex items-center gap-1.5 border border-transparent px-2 xl:px-3 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-zinc-500 transition-colors hover:border-accent/40 hover:bg-accent/10 hover:text-accent">{item.label}<ArrowUpRight aria-hidden="true" className="h-3 w-3 opacity-70" /></Link>)}</div>
          <div className="flex items-center gap-1.5 sm:gap-2">
            {spatial && <button type="button" aria-label="Open orbit map" aria-haspopup="dialog" onClick={() => { setOpen(false); openAtlas(); }} data-cursor="hover" className="inline-flex h-11 min-w-11 items-center justify-center gap-2 border border-blue/40 px-2 font-mono text-[11px] uppercase text-blue-soft hover:bg-blue/15"><Orbit size={17} /><span className="hidden xl:inline">Map</span></button>}
            <button type="button" aria-label="Toggle 3D mode" onPointerEnter={warmOrbit} onFocus={warmOrbit} aria-pressed={spatial} onClick={toggleSpatial} data-cursor="hover"
              className="inline-flex h-11 items-center gap-1.5 border border-white/10 px-2 font-mono text-xs text-zinc-300 transition-colors hover:text-white aria-pressed:border-accent/70 aria-pressed:bg-accent/15 aria-pressed:text-accent">
              <Box size={15} aria-hidden="true" />3D
            </button>
            <div className="relative"><AnimatePresence>{systemActive && level === "full" && <m.span key="ring" className="pointer-events-none absolute inset-[-3px] rounded-sm border border-accent/70" initial={{ scale: 1, opacity: 0.7 }} animate={{ scale: 1.55, opacity: 0 }} transition={{ duration: 1.1, repeat: Infinity, ease: "easeOut" }} />}</AnimatePresence><button type="button" onClick={onToggleSystem} onPointerUp={(e) => { if (e.pointerType !== "mouse") e.currentTarget.blur(); }} data-cursor="hover" data-sys-toggle className={cn("nav-sys-btn relative inline-flex h-11 min-w-[4.25rem] items-center justify-center gap-2 border px-2.5 font-mono text-[11px] uppercase tracking-[0.13em] transition-colors", systemActive ? "border-accent/60 text-accent" : "border-white/[0.1] text-zinc-300")} aria-pressed={systemActive} aria-label="Toggle system mode" aria-keyshortcuts="Shift+S"><Power className={cn("h-3 w-3 transition-colors", systemActive ? "text-accent" : "")} /><span>SYS</span></button></div><a href={`mailto:${profile.email}`} data-cursor="hover" className="btn-solid hidden min-h-11 items-center bg-bone px-3 text-[11px] font-semibold text-background sm:inline-flex"><span>Contact</span></a><button ref={menuButtonRef} type="button" onClick={() => setOpen((value) => !value)} data-cursor="hover" className="inline-flex h-11 w-11 items-center justify-center border border-white/[0.1] text-zinc-200 lg:hidden" aria-label="Toggle navigation" aria-controls="mobile-navigation" aria-expanded={open}>{open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}</button></div>
        </div>
      </div>
      <AnimatePresence>{open && <m.div id="mobile-navigation" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: reduced ? 0 : dur.micro }} className="mt-2 border border-white/[0.09] bg-surface/98 p-2 lg:hidden max-h-[calc(100dvh-6.5rem-env(safe-area-inset-top))] overflow-y-auto overscroll-contain">{navItems.map((item) => item.href.startsWith("#")
              ? <a key={item.href} href={item.href} onClick={(event) => go(event, item.href)} className="flex min-h-12 items-center px-3 font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-400 hover:bg-white/[0.04] hover:text-white">{item.label}</a>
              : <Link key={item.href} to={item.href} onClick={() => setOpen(false)} className="flex min-h-12 items-center gap-2 px-3 font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-400 hover:bg-white/[0.04] hover:text-white">{item.label}<ArrowUpRight aria-hidden="true" className="h-3 w-3 opacity-70" /></Link>)}
              {/* Contact is a full row of its own rather than a squeezed extra
                  button: same 48px target as every other entry, and it keeps the
                  bar's own Contact button — hidden below sm — reachable on a
                  phone. Last in the panel so it does not displace navigation. */}
              <a href={`mailto:${profile.email}`} onClick={() => setOpen(false)} className="mt-1 flex min-h-12 items-center gap-2 border-t border-white/[0.08] px-3 font-mono text-[11px] uppercase tracking-[0.14em] text-accent hover:bg-white/[0.04] hover:text-white"><Mail aria-hidden="true" className="h-3.5 w-3.5" />Contact</a></m.div>}</AnimatePresence>
    </m.nav>
  </>;
}
