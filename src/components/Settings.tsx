import { useRef } from "react";
import type { AppState } from "../lib/types";

export default function Settings(props: {
  state: AppState;
  onImport: (s: AppState) => void;
  onReset: () => void;
}) {
  const fileRef = useRef<HTMLInputElement>(null);

  function exportJSON() {
    const blob = new Blob([JSON.stringify(props.state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `life-robot-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  async function importJSON(file: File) {
    const text = await file.text();
    const parsed = JSON.parse(text);
    if (!parsed || typeof parsed !== "object" || !("tasks" in parsed) || !("habits" in parsed)) {
      alert("Backup invalide.");
      return;
    }
    props.onImport(parsed as AppState);
  }

  return (
    <div className="card">
      <div className="row space">
        <h2>Sauvegarde</h2>
        <small>important si tel perdu/reset</small>
      </div>

      <div className="row" style={{ marginTop: 8 }}>
        <button className="primary" onClick={exportJSON}>
          Exporter
        </button>

        <button onClick={() => fileRef.current?.click()}>Importer</button>
        <input
          ref={fileRef}
          type="file"
          accept="application/json"
          style={{ display: "none" }}
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) importJSON(f);
            if (e.target) e.target.value = "";
          }}
        />

        <button className="ghost" onClick={props.onReset} title="Efface tout">
          Reset
        </button>
      </div>

      <small style={{ display: "block", marginTop: 10, color: "var(--muted)" }}>
        Conseil: export 1×/semaine (dimanche) dans Google Drive ou sur PC.
      </small>
    </div>
  );
}
