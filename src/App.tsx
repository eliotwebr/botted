import { useEffect, useMemo, useState } from "react";
import Header from "./components/Header";
import QuickAdd from "./components/QuickAdd";
import TaskList from "./components/TaskList";
import Habits from "./components/Habits";
import TodayBoard from "./components/TodayBoard";
import Stats from "./components/Stats";
import Settings from "./components/Settings";

import { getState, resetState, setState } from "./lib/db";
import type { AppState, Task } from "./lib/types";
import { todayISO } from "./lib/date";
import { seedHabits, seedTodayTasks } from "./lib/seed";

function ensureSeed(state: AppState): AppState {
  let changed = false;

  if (!Array.isArray(state.habits) || state.habits.length === 0) {
    state.habits = seedHabits();
    changed = true;
  }
  if (!Array.isArray(state.tasks) || state.tasks.length === 0) {
    state.tasks = seedTodayTasks();
    changed = true;
  }
  if (!state.streakDays) {
    state.streakDays = {};
    changed = true;
  }

  return changed ? { ...state } : state;
}

export default function App() {
  const [state, setLocalState] = useState<AppState | null>(null);
  const today = todayISO();

  useEffect(() => {
    (async () => {
      const seeded = ensureSeed(await getState());
      setLocalState(seeded);
      await setState(seeded);
    })();
  }, []);

  async function commit(next: AppState) {
    setLocalState(next);
    await setState(next);
  }

  const todayTasks = useMemo(() => {
    if (!state) return [];
    return state.tasks
      .filter((t) => t.scheduledFor === today)
      .sort((a, b) => (a.completedAt ? 1 : 0) - (b.completedAt ? 1 : 0));
  }, [state, today]);

  const pinned = useMemo(() => todayTasks.filter((t) => t.pinned), [todayTasks]);
  const blocks = useMemo(() => todayTasks.filter((t) => t.kind === "BLOCK"), [todayTasks]);

  const backlog = useMemo(() => {
    if (!state) return [];
    return state.tasks.filter((t) => t.scheduledFor !== today).slice(-30).reverse();
  }, [state, today]);

  if (!state) {
    return (
      <div className="container">
        <small>Chargement…</small>
      </div>
    );
  }

  // ✅ Fix TypeScript : à partir d’ici, s est AppState (non-null)
  const s = state;

  function updateStreakIfNeeded(next: AppState) {
    const didTask = next.tasks.some((t) => t.scheduledFor === today && !!t.completedAt);
    const didHabit = next.habits.some((h) => (h.log[today] ?? 0) >= h.targetDaily);
    if (didTask || didHabit) {
      next.streakDays = { ...next.streakDays, [today]: true };
    }
  }

  function addTask(t: Task) {
    const next: AppState = { ...s, tasks: [t, ...s.tasks] };
    commit(next);
  }

  function toggleTask(id: string) {
    const next: AppState = {
      ...s,
      tasks: s.tasks.map((t) => {
        if (t.id !== id) return t;
        const done = !!t.completedAt;
        return { ...t, completedAt: done ? undefined : Date.now() };
      })
    };
    updateStreakIfNeeded(next);
    commit(next);
  }

  function deleteTask(id: string) {
    const next: AppState = { ...s, tasks: s.tasks.filter((t) => t.id !== id) };
    commit(next);
  }

  function habitPlus(habitId: string) {
    const next: AppState = {
      ...s,
      habits: s.habits.map((h) => {
        if (h.id !== habitId) return h;
        const cur = h.log[today] ?? 0;
        return { ...h, log: { ...h.log, [today]: cur + 1 } };
      })
    };
    updateStreakIfNeeded(next);
    commit(next);
  }

  function habitMinus(habitId: string) {
    const next: AppState = {
      ...s,
      habits: s.habits.map((h) => {
        if (h.id !== habitId) return h;
        const cur = h.log[today] ?? 0;
        const n = Math.max(0, cur - 1);
        return { ...h, log: { ...h.log, [today]: n } };
      })
    };
    commit(next);
  }

  function onImport(imported: AppState) {
    const normalized: AppState = {
      version: 1,
      tasks: Array.isArray(imported.tasks) ? imported.tasks : [],
      habits: Array.isArray(imported.habits) ? imported.habits : seedHabits(),
      streakDays: imported.streakDays ?? {}
    };
    commit(ensureSeed(normalized));
  }

  async function onReset() {
    await resetState();
    const fresh = ensureSeed(await getState());
    setLocalState(fresh);
  }

  return (
    <div className="container">
      <Header />

      <div className="grid">
        <div className="grid" style={{ gridTemplateColumns: "1fr", gap: 12 }}>
          <QuickAdd onAdd={addTask} />

          <TaskList
            title="Tâches du jour"
            tasks={todayTasks}
            onToggle={toggleTask}
            onDelete={deleteTask}
          />

          <TaskList
            title="Backlog (30 dernières)"
            tasks={backlog}
            onToggle={toggleTask}
            onDelete={deleteTask}
          />
        </div>

        <div className="grid" style={{ gridTemplateColumns: "1fr", gap: 12 }}>
          <TodayBoard today={today} pinned={pinned} blocks={blocks} />
          <Habits habits={s.habits} onHabitPlus={habitPlus} onHabitMinus={habitMinus} />
          <Stats state={s} today={today} />
          <Settings state={s} onImport={onImport} onReset={onReset} />
        </div>
      </div>
    </div>
  );
}
