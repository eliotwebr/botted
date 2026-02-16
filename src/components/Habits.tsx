import type { Habit } from "../lib/types";

export default function Habits(props: {
  habits: Habit[];
  onHabitPlus: (habitId: string) => void;
  onHabitMinus: (habitId: string) => void;
}) {
  return (
    <div className="card">
      <div className="row space">
        <h2>Quotidien non négociable</h2>
        <small>petit mais tous les jours</small>
      </div>

      <div className="list">
        {props.habits.map((h) => {
          const ok = h.countToday >= h.targetDaily;
          return (
            <div key={h.id} className="item">
              <div className={"checkbox " + (ok ? "checked" : "")}>{ok ? "✓" : ""}</div>

              <div style={{ flex: 1 }}>
                <div className="title">{h.title}</div>
                <div className="meta">
                  <span className="badge">{h.countToday}/{h.targetDaily}</span>
                  {ok && <span className="badge done">validé</span>}
                </div>
              </div>

              <button onClick={() => props.onHabitMinus(h.id)}>-</button>
              <button className="primary" onClick={() => props.onHabitPlus(h.id)}>+</button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
