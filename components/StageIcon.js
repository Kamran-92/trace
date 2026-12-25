export default function StageIcon({icon}){
  const s={code:"< >",square:"□",layers:"≋",arrow:"→"};
  return <div className="stage-icon">{s[icon]||"→"}</div>;
}
