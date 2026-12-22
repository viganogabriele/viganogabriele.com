import { useRef, useState } from "react";
import { Layers3 } from "lucide-react";
import { useInView } from "framer-motion";
import { projects } from "../../data/projects";
import "./project-lab.css";

function Model({ selected }: { selected: number }) {
  switch (selected) {
    case 0:
      return <>{["01","02","03","04"].map(slot =>
        <div className="rack" key={slot}><span>{slot}</span><i /><i /><i /><b /></div>)}</>;
    case 1:
      return <>{["</>", "GV", "✦"].map(mark =>
        <div className="window-pane" key={mark}><b>• • •</b>{mark}</div>)}</>;
    case 2:
      return <>{["01", "02", "03"].map((n, i) =>
        <div className="quest" key={n}><b>LEVEL {n}</b><strong>{["✦", "✧", "★"][i]}</strong><i /></div>)}</>;
    default:
      return <>{Array.from({ length: 5 }, (_, i) =>
        <div className="node-arm" key={i} style={{ rotate: (i * 72) + "deg" }}><i /><i /><i /></div>)}
        <div className="node-center">PN</div></>;
  }
}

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
        <div className="lab-model"><Model selected={selected} /></div>
      </div>
      <div className="lab-controls">
        <span>{project.buildMeta}</span>
        <button aria-pressed={expanded} onClick={() => setExpanded(!expanded)}><Layers3 size={15} />{expanded ? "Collapse" : "Expand"}</button>
      </div>
    </div>
  </div>;
}
