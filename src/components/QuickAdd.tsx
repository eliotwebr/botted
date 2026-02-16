import { useMemo, useState } from "react";
import type { Effort, ProjectKey, Task, TaskKind } from "../lib/types";
import { todayISO } from "../lib/date";

function uid() {
  return Math.random().toString(16).slice(2) + "_" + Date.now().toString(16);
}

const PROJECTS: { key: ProjectKey; label: string }[] = [
  { key: "TIKTOK", label: "TikTok ridermasqué" },
  { key: "SPORT", label: "Sport / muscle-up" },
  { key: "QRWIN", label: "QRwin (MVP)" },
  { key: "JOB", label: "Job (boulangerie)" },
  { key: "GUITARE", label: "Guitare" },
  { key: "BIBLE", label: "Bible / prière" },
  { key: "SOCIAL", label: "Social" },
  { key: "NUTRITION", label: "Nutrition" },
  { key: "ADMIN", label: "Admin" }
];

const EFFORTS: Effort[] = ["10s", "2m", "15m", "60m", "deep"];

export default function QuickAdd(props: { onAdd: (t: Task) => void }) {
  const [title, setTitle] = useState("");
  const [project, setProject] = useState<ProjectKey>("TIKTOK");
  const [effort, setEffort] = useState<Effort>("2m");
  const [kind, setKind] = useState<TaskKind>("TASK");
  const [schedule, setSchedule] = useState(todayISO());

  const canAdd = useMemo(() => title.trim().length >= 2, [title]);

  function add() {
    if (!canAdd) return;
    const t: Task = {
      id: uid(),
      title: title.trim(),
      project,
      kind,
      effort,
      createdAt: Date.now(),
      scheduledFor: schedule
    };
    props.onAdd(t);
    setTitle("");
    setEffort("2m");
    setKind("TASK");
    setProject("TIKTOK");
  }

  return (
    <div className="card">
      <div className="row space">
        <h2>Ajout instantané</h2>
        <small>
          <span className="kbd">Enter</span> pour ajouter
        </small>
      </div>

      <div className="row" style={{ marginTop: 8 }}>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="3 mots, action directe…"
          style={{ flex: 1, minWidth: 220 }}
          onKeyDown={(e) => {
            if (e.key === "Enter") add();
          }}
        />
        <button className="primary" onClick={add} disabled={!canAdd}>
          + Ajouter
        </button>
      </div>

      <div className="row" style={{ marginTop: 10 }}>
        <select value={project} onChange={(e) => setProject(e.target.value as ProjectKey)}>
          {PROJECTS.map((p) => (
            <option key={p.key} value={p.key}>
              {p.label}
            </option>
          ))}
        </select>

        <select value={kind} onChange={(e) => setKind(e.target.value as TaskKind)}>
          <option value="TASK">Tâche</option>
          <option value="BLOCK">Bloc</option>
          <option value="HABIT">Habitude</option>
        </select>

        <select value={effort} onChange={(e) => setEffort(e.target.value as Effort)}>
          {EFFORTS.map((x) => (
            <option key={x} value={x}>
              {x}
            </option>
          ))}
        </select>

        <input
          type="date"
          value={schedule}
          onChange={(e) => setSchedule(e.target.value)}
          style={{ minWidth: 160 }}
        />
      </div>

      <small style={{ display: "block", marginTop: 10, color: "var(--muted)" }}>
        Astuce: mettez <b>deep</b> uniquement pour vos blocs “proprement travaillés” (90–120 min).
      </small>
    </div>
  );
}
