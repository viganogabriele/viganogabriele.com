import { OrbitContext } from "../components/orbit/context";
import { memo, useRef, useLayoutEffect, useCallback, useState, lazy, Suspense } from "react";
import { About } from "../components/sections/About";
import { Certifications } from "../components/sections/Certifications";
import { Expertise } from "../components/sections/Expertise";
import { Hero } from "../components/sections/Hero";
import { Journey } from "../components/sections/Journey";
import { Notes } from "../components/sections/Notes";
import { Projects } from "../components/sections/Projects";
import { TechStack } from "../components/sections/TechStack";
import { AppShell } from "../components/layout/AppShell";
import { Footer } from "../components/layout/Footer";
import { Navbar } from "../components/layout/Navbar";
import { SystemModeOverlay } from "../components/layout/SystemModeOverlay";
import { ScrollBar } from "../components/motion/ScrollBar";
import { useSystemMode } from "../hooks/useSystemMode";
import { homeMetadata, websitePersonJsonLd } from "../data/site";
import { JsonLd, PageMeta } from "../lib/seo";
import { useRouteReady } from "../hooks/useRouteReady";
import { useMotionProfile } from "../hooks/useMotionProfile";

import "../components/orbit/orbit.css";

const Atlas = lazy(() => import("../components/orbit/Atlas"));

// Match SYS mode: a round trip through a note or CV keeps the current
// view, while a full reload always opens the standard portfolio.
let orbitEnabled = false;

export const HomePage = memo(function HomePage() {
  const { prefersReducedMotion: reduced } = useMotionProfile();
  const { active: systemActive, transitionId: systemTransitionId, toggle: toggleSystem, webkitSafeMode, laserEnabled } = useSystemMode();
  const [spatial, setSpatial] = useState(orbitEnabled);
  const readingPosition = useRef<{ element: HTMLElement; top: number } | null>(null);
  const [mapOpen, setMapOpen] = useState(false);
  useRouteReady();

  const toggleSpatial = () => {
    const line = innerHeight * .42;
    const sections = Array.from(document.querySelectorAll<HTMLElement>("main > section, main footer"));
    const section = sections.findLast(node => node.getBoundingClientRect().top <= line);
    if (section && section.id !== "top") {
      // Mobile planets push the heading and text down inside the section.
      // Anchor to the closest stable text, skipping cards replaced on toggle.
      let element = section;
      let distance = Infinity;
      for (const node of section.querySelectorAll<HTMLElement>("h2, h3, p, li, [data-scroll-anchor]")) {
        if (node.closest("[data-carousel-card]")) continue;
        const rect = node.getBoundingClientRect();
        if (!rect.height) continue;
        const gap = Math.max(0, rect.top - line, line - rect.bottom);
        if (gap < distance) {
          distance = gap;
          element = node;
        }
        if (!gap) break;
      }
      readingPosition.current = { element, top: element.getBoundingClientRect().top };
    }
    setMapOpen(false);
    orbitEnabled = !spatial;
    setSpatial(orbitEnabled);
  };

  useLayoutEffect(() => {
    const position = readingPosition.current;
    if (!position) return;
    readingPosition.current = null;
    window.scrollBy({ top: position.element.getBoundingClientRect().top - position.top, behavior: "instant" });
  }, [spatial]);

  const scrollToSection = useCallback((target: string) => {
    const selector = target === "body" ? "body" : target;
    const element = document.querySelector<HTMLElement>(selector);
    if (!element) return;
    // Keep the current history entry and its restoration key. A section jump
    // should not remount the route or replay its loading overlay.
    window.history.replaceState(window.history.state, "", `${window.location.pathname}${window.location.search}${target === "body" ? "" : target}`);
    element.tabIndex = -1;
    element.focus({ preventScroll: true });
    if (selector === "body") {
      window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
      return;
    }
    const y = element.getBoundingClientRect().top + window.scrollY - 92;
    window.scrollTo({ top: y, behavior: reduced ? "auto" : "smooth" });
  }, [reduced]);

  return (
    <AppShell ambient={!spatial}>
      <PageMeta metadata={homeMetadata} />
      <JsonLd id="website-person" data={websitePersonJsonLd} />
      <ScrollBar />
      <Navbar openAtlas={() => setMapOpen(true)} spatial={spatial} toggleSpatial={toggleSpatial} onNavigate={scrollToSection} systemActive={systemActive} onToggleSystem={toggleSystem} />
      <SystemModeOverlay active={systemActive} transitionId={systemTransitionId} safeMode={webkitSafeMode} laserEnabled={laserEnabled} />
      {spatial && <Suspense fallback={null}><Atlas open={mapOpen} onClose={() => setMapOpen(false)} onNavigate={scrollToSection} /></Suspense>}
      <main id="main-content" className={spatial ? "spatial" : undefined}>
        <Hero spatial={spatial} systemActive={systemActive} onToggleSystem={toggleSystem} />
        <OrbitContext.Provider value={spatial}>
          <About />
          <Expertise />
          <Projects />
          <TechStack />
          <Journey />
          <Notes />
          <Certifications />
        </OrbitContext.Provider>
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Footer />
        </div>
      </main>
    </AppShell>
  );
});
