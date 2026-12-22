import "./project-model.css";

export default function Model({ selected }: { selected: number }) {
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
