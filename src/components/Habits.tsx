import type { Habit } from "../lib/types";
import { todayISO } from "../lib/date";

export default function Habits(props: {
  habits: Habit[];
  onHabitPlus: (habitId: string) => void;
  onHabitMinus: (habitId: string) => void;
}) {
  const day = todayISO();

  return (
    <div className="card">
      <div className="row space">
        <h2>Habitudes (quotidien)</h2>
        <small>petites, non négociables</small>
      </div>

      <div className="list">
        {props.habits.map((h) => {
          const count = h.log[day] ?? 0;
          const ok = count >= h.targetDaily;
          return (
            <div key={h.id} className="item">
              <div className={"checkbox " + (ok ? "checked" : "")}>{ok ? "✓" : ""}</div>

              <div style={{ flex: 1 }}>
                <div className="title">{h.title}</div>
                <div className="meta">
                  <span className="badge">
                    {count}/{h.targetDaily}
                  </span>
                  {ok && <span className="badge done">validé</span>}
                </div>
              </div>

              <button onClick={() => props.onHabitMinus(h.id)}>-</button>
              <button className="primary" onClick={() => props.onHabitPlus(h.id)}>
                +
              </button>
            </div>
          );
        })}
      </div>

      <small style={{ display: "block", marginTop: 10, color: "var(--muted)" }}>
        Si fatigue: validez en “version mini” plutôt que de sauter (ex: 10 min guitare).
      </small>
    </div>
  );
}
