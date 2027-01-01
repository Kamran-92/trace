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
