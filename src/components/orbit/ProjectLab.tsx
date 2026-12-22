import { lazy, Suspense, useRef, useState } from "react";
import { Layers3 } from "lucide-react";
import { useInView } from "framer-motion";
import { projects } from "../../data/projects";
import "./project-lab.css";

// Keep the responsive list and controls in flow while the artwork loads.
// The fixed-height scene reserves the same space before and after Suspense.
const Model = lazy(() => import("./ProjectModel"));

export default function ProjectLab({ selected, select }: { selected: number; select: (i: number) => void }) {
  const [expanded, setExpanded] = useState(false);
  const project = projects[selected];
  const stage = useRef<HTMLDivElement>(null);
  const visible = useInView(stage);
  return <div className="lab">
    <div role="group" aria-label="Selected projects" className="lab-list">
      {projects.map(({ title, index }, i) => <button key={title} aria-pressed={i === selected} onClick={() => select(i)}>
        <span>{index}</span>{title.replace("\n"," ")}
      </button>)}
    </div>
    <div ref={stage} className="lab-stage" data-visible={visible}>
      <div className="lab-scene" data-expanded={expanded} key={selected} aria-hidden="true">
        <Suspense fallback={null}><div className="lab-model"><Model selected={selected} /></div></Suspense>
      </div>
      <div className="lab-controls">
        <span>{project.buildMeta}</span>
        <button aria-pressed={expanded} onClick={() => setExpanded(!expanded)}><Layers3 size={15} />{expanded ? "Collapse" : "Expand"}</button>
      </div>
    </div>
  </div>;
}
