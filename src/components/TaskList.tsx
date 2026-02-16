import type { ProjectKey, Task } from "../lib/types";

function projectLabel(p: ProjectKey) {
  switch (p) {
    case "TIKTOK": return "TikTok";
    case "SPORT": return "Sport";
    case "QRWIN": return "QRwin";
    case "GUITARE": return "Guitare";
    case "BIBLE": return "Bible";
    case "SOCIAL": return "Social";
    case "NUTRITION": return "Nutrition";
    case "JOB": return "Job";
    default: return "Admin";
  }
}

export default function TaskList(props: {
  tasks: Task[];
  onToggle: (id: string) => void;
  title: string;
}) {
  const done = props.tasks.filter(t => t.completedAt).length;

  return (
    <div className="card">
      <div className="row space">
        <h2>{props.title}</h2>
        <span className="badge">{done}/{props.tasks.length}</span>
      </div>

      <div className="list">
        {props.tasks.map((t) => {
          const isDone = !!t.completedAt;
          return (
            <div key={t.id} className="item">
              <div
                className={"checkbox " + (isDone ? "checked" : "")}
                onClick={() => props.onToggle(t.id)}
                role="button"
                aria-label="toggle"
                title="Valider"
              >
                {isDone ? "✓" : ""}
              </div>

              <div style={{ flex: 1 }}>
                <div className="title" style={{ textDecoration: isDone ? "line-through" : "none" }}>
                  {t.title}
                </div>
                <div className="meta">
                  <span className={"badge " + (t.pinned ? "pillar" : "")}>{projectLabel(t.project)}</span>
                  <span className="badge">{t.effort}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
