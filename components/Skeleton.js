export function Skeleton({ variant = "line", style }) {
  return <span className={`skel skel-${variant}`} style={style} aria-hidden="true" />;
}
export function RepoRowSkeleton() {
  return (
    <div className="skel-card skel-row">
      <Skeleton variant="avatar" />
      <span className="skel-grow"><Skeleton variant="line" style={{ width: "42%" }} /><Skeleton variant="line" style={{ width: "78%" }} /><Skeleton variant="chip" /></span>
      <Skeleton variant="chip" />
    </div>
  );
}
export function CardSkeleton() {
  return (
    <div className="skel-card">
      <Skeleton variant="image" />
      <Skeleton variant="line" style={{ width: "65%" }} />
      <Skeleton variant="line" style={{ width: "88%" }} />
      <Skeleton variant="bar" />
      <Skeleton variant="button" />
    </div>
  );
}
export default function PageSkeleton({ rows = 5, cards = 0 }) {
  return (
    <div className="skel-page" role="status" aria-busy="true" aria-label="Loading">
      <Skeleton variant="title" />
      <Skeleton variant="line" style={{ width: "38%" }} />
      {cards > 0 ? (
        <div className="skel-grid">{Array.from({ length: cards }, (_, i) => <CardSkeleton key={i} />)}</div>
      ) : (
        <div className="skel-list">{Array.from({ length: rows }, (_, i) => <RepoRowSkeleton key={i} />)}</div>
      )}
    </div>
  );
}
const L = ({ w }) => <Skeleton variant="line" style={{ width: w }} />;
export function RouteSkeleton({ kind }) {
  const rows = (n) => <div className="skel-list">{Array.from({ length: n }, (_, i) => <RepoRowSkeleton key={i} />)}</div>;
  const cards = (n) => <div className="skel-grid">{Array.from({ length: n }, (_, i) => <CardSkeleton key={i} />)}</div>;
  const head = <><Skeleton variant="title" /><L w="38%" /></>;
  let body;
  if (kind === "home") body = <><div className="skel-card skel-hero"><span className="skel-grow"><Skeleton variant="title" /><span className="skel-inline"><Skeleton variant="button" /><Skeleton variant="button" /></span><span className="skel-inline"><Skeleton variant="chip" /><Skeleton variant="chip" /></span></span><Skeleton variant="image" style={{ width: 220, height: 220, borderRadius: "50%" }} /></div>{rows(5)}<div className="skel-grid">{cards(3)}{cards(3)}</div></>;
  else if (kind === "trending") body = <>{head}<span className="skel-inline"><Skeleton variant="chip" /><Skeleton variant="chip" /><Skeleton variant="chip" /></span>{rows(6)}</>;
  else if (kind === "categories") body = <>{head}<span className="skel-inline"><Skeleton variant="chip" /><Skeleton variant="chip" /><Skeleton variant="chip" /><Skeleton variant="chip" /></span>{cards(9)}</>;
  else if (kind === "roadmaps") body = <>{head}{cards(6)}</>;
  else if (kind === "roadmap-detail") body = <><div className="skel-inline skel-spread"><span className="skel-grow"><Skeleton variant="title" /><L w="55%" /></span><div className="skel-card" style={{ minWidth: 300 }}><L w="60%" /><Skeleton variant="bar" /><Skeleton variant="button" /></div></div><div className="skel-card"><span className="skel-inline"><Skeleton variant="chip" /><Skeleton variant="chip" /><Skeleton variant="chip" /><Skeleton variant="chip" /></span></div><div className="skel-grid">{cards(4)}</div><div className="skel-card skel-row"><L w="45%" /><Skeleton variant="button" /></div></>;
  else if (kind === "learning") body = <>{head}<span className="skel-inline"><Skeleton variant="chip" /><Skeleton variant="chip" /><Skeleton variant="chip" /></span>{cards(6)}</>;
  else body = <>{head}<div className="skel-grid">{cards(2)}{cards(2)}</div>{rows(3)}</>;
  return <div className="skel-page" role="status" aria-busy="true" aria-label="Loading">{body}</div>;
}
