import { useMemo } from "react";
import type { AppState } from "../lib/types";

export default function Stats(props: { state: AppState; today: string }) {
  const { tasks, habits, streakDays } = props.state;

  const completedToday = useMemo(
    () => tasks.filter((t) => t.scheduledFor === props.today && t.completedAt).length,
    [tasks, props.today]
  );

  const streakCount = useMemo(() => Object.keys(streakDays).length, [streakDays]);

  const habitDoneToday = useMemo(() => {
    return habits.filter((h) => (h.log[props.today] ?? 0) >= h.targetDaily).length;
  }, [habits, props.today]);

  return (
    <div className="card">
      <div className="row space">
        <h2>Stats</h2>
        <small>simple et efficace</small>
      </div>

      <div className="row" style={{ marginTop: 8 }}>
        <span className="badge done">Faits aujourd’hui: {completedToday}</span>
        <span className="badge">
          Habitudes validées: {habitDoneToday}/{habits.length}
        </span>
        <span className="badge pillar">Jours “streak”: {streakCount}</span>
      </div>

      <hr />

      <small style={{ color: "var(--muted)" }}>
        Streak = au moins 1 action complétée dans la journée (tâche ou habitude).
      </small>
    </div>
  );
}
