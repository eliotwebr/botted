import type { Task } from "../lib/types";

export default function TodayBoard(props: { today: string; tasks: Task[] }) {
  const done = props.tasks.filter((t) => t.completedAt).length;
  const pillars = props.tasks.filter((t) => t.pinned);
  const donePillars = pillars.filter((t) => t.completedAt).length;

  return (
    <div className="card">
      <div className="row space">
        <h2>Checklist du jour</h2>
        <span className="badge">{props.today}</span>
      </div>

      <div className="row" style={{ marginTop: 8 }}>
        <span className="badge pillar">Piliers: {donePillars}/{pillars.length}</span>
        <span className="badge done">Total: {done}/{props.tasks.length}</span>
      </div>

      <hr />
      <small style={{ color: "var(--muted)" }}>
        Reset chaque jour. Pas d’historique. Vous cochez, vous avancez.
      </small>
    </div>
  );
}
