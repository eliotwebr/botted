import type { ProjectKey, Task } from "../lib/types";

function projectLabel(p: ProjectKey) {
  switch (p) {
    case "TIKTOK":
      return "TikTok";
    case "SPORT":
      return "Sport";
    case "QRWIN":
      return "QRwin";
    case "GUITARE":
      return "Guitare";
    case "BIBLE":
      return "Bible";
    case "SOCIAL":
      return "Social";
    case "NUTRITION":
      return "Nutrition";
    case "JOB":
      return "Job";
    default:
      return "Admin";
  }
}

export default function TaskList(props: {
  tasks: Task[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  title: string;
}) {
  return (
    <div className="card">
      <div className="row space">
        <h2>{props.title}</h2>
        <span className="badge">{props.tasks.length} items</span>
      </div>

      <div className="list">
        {props.tasks.length === 0 ? (
          <small>Aucune tâche ici.</small>
        ) : (
          props.tasks.map((t) => {
            const done = !!t.completedAt;
            return (
              <div key={t.id} className="item">
                <div
                  className={"checkbox " + (done ? "checked" : "")}
                  onClick={() => props.onToggle(t.id)}
                  role="button"
                  aria-label="toggle"
                  title="Terminer"
                >
                  {done ? "✓" : ""}
                </div>

                <div style={{ flex: 1 }}>
                  <div className="title" style={{ textDecoration: done ? "line-through" : "none" }}>
                    {t.title}
                  </div>
                  <div className="meta">
                    <span className={"badge " + (t.pinned ? "pillar" : "")}>
                      {projectLabel(t.project)}
                    </span>
                    <span className="badge">{t.kind}</span>
                    <span className={"badge " + (t.kind === "BLOCK" ? "block" : "")}>
                      {t.effort}
                    </span>
                    <span className="badge">{t.scheduledFor}</span>
                    {done && <span className="badge done">fait</span>}
                  </div>
                </div>

                <button className="ghost" onClick={() => props.onDelete(t.id)} title="Supprimer">
                  ✕
                </button>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
