import type { Task } from "../lib/types";

export default function TodayBoard(props: { today: string; pinned: Task[]; blocks: Task[] }) {
  const donePinned = props.pinned.filter((t) => t.completedAt).length;
  const doneBlocks = props.blocks.filter((t) => t.completedAt).length;

  return (
    <div className="card">
      <div className="row space">
        <h2>Aujourd’hui</h2>
        <span className="badge">{props.today}</span>
      </div>

      <div className="row" style={{ marginTop: 8 }}>
        <span className="badge pillar">
          Piliers: {donePinned}/{props.pinned.length}
        </span>
        <span className="badge block">
          Blocs: {doneBlocks}/{props.blocks.length}
        </span>
      </div>

      <hr />

      <small style={{ color: "var(--muted)" }}>
        Règle: <b>1 seul gros bloc</b> les jours de taf. Le week-end: <b>2 gros blocs</b>.
      </small>
    </div>
  );
}
