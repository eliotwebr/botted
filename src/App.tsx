import { useEffect, useMemo, useState } from "react";
import Header from "./components/Header";
import TaskList from "./components/TaskList";
import Habits from "./components/Habits";
import TodayBoard from "./components/TodayBoard";
import Settings from "./components/Settings";

import { getState, resetState, setState } from "./lib/db";
import type { AppState } from "./lib/types";
import { todayISO } from "./lib/date";
import { seedHabits, seedTodayTasks } from "./lib/seed";

function buildFresh(today: string, prev?: AppState): AppState {
  return {
    version: 2,
    lastDay: today,
    tasks: seedTodayTasks(today),
    habits: seedHabits(),
    settings: prev?.settings ?? { notificationsEnabled: false }
  };
}

function nowMinutes() {
  const d = new Date();
  return d.getHours() * 60 + d.getMinutes();
}

function canNotify() {
  return typeof Notification !== "undefined" && Notification.permission === "granted";
}

function buildTodayBrief(tasks: { title: string; completedAt?: number }[], habits: { title: string; countToday: number; targetDaily: number }[]) {
  const todoTasks = tasks.filter(t => !t.completedAt).map(t => `• ${t.title}`).slice(0, 6);
  const todoHabits = habits
    .filter(h => h.countToday < h.targetDaily)
    .map(h => `• ${h.title}`)
    .slice(0, 6);

  const lines = [...todoTasks, ...todoHabits];
  if (lines.length === 0) return "Tout est clean ✅";
  return lines.join("\n");
}

export default function App() {
  const [state, setLocalState] = useState<AppState | null>(null);
  const today = todayISO();

  async function commit(next: AppState) {
    setLocalState(next);
    await setState(next);
  }

  // ✅ Hook 1: load + reset quotidien
  useEffect(() => {
    (async () => {
      const saved = await getState();

      if (!saved.lastDay || saved.lastDay !== today) {
        const fresh = buildFresh(today, saved);
        await commit(fresh);
        return;
      }

      setLocalState(saved);
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [today]);

  // ✅ Hook 2-3: memo toujours appelés (même si state null)
  const tasks = useMemo(() => state?.tasks ?? [], [state]);
  const habits = useMemo(() => state?.habits ?? [], [state]);

  // ✅ Hook 4: notifs 9h/21h — toujours appelé, mais no-op si state null
  useEffect(() => {
    if (!state) return;
    if (!state.settings.notificationsEnabled) return;
    if (!canNotify()) return;

    const mins = nowMinutes();
    const inMorningWindow = mins >= 9 * 60 && mins <= 12 * 60;      // 09:00–12:00
    const inNightWindow = mins >= 21 * 60 && mins <= 23 * 60 + 59;  // 21:00–23:59

    // 9h brief
    if (inMorningWindow && state.settings.lastDailyBriefDate !== today) {
      const body = buildTodayBrief(tasks, habits);
      new Notification("Life Robot — Aujourd’hui", { body });

      // marque envoyé (sans casser l’ordre des hooks)
      const next: AppState = {
        ...state,
        settings: { ...state.settings, lastDailyBriefDate: today }
      };
      commit(next);
      return;
    }

    // 21h nudge
    if (inNightWindow && state.settings.lastDailyNudgeDate !== today) {
      const remainingTasks = tasks.filter(t => !t.completedAt).length;
      const remainingHabits = habits.filter(h => h.countToday < h.targetDaily).length;

      const body =
        remainingTasks + remainingHabits === 0
          ? "Tout est validé ✅ Dormez tôt."
          : `Reste: ${remainingTasks} objectifs + ${remainingHabits} habitudes.\nFinissez ce qui compte.`;

      new Notification("Life Robot — Fin de journée", { body });

      const next: AppState = {
        ...state,
        settings: { ...state.settings, lastDailyNudgeDate: today }
      };
      commit(next);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state, today, tasks, habits]);

  // UI de chargement (après tous les hooks)
  if (!state) {
    return (
      <div className="container">
        <small>Chargement…</small>
      </div>
    );
  }

  const s = state;

  function toggleTask(id: string) {
    const next: AppState = {
      ...s,
      tasks: s.tasks.map((t) =>
        t.id === id ? { ...t, completedAt: t.completedAt ? undefined : Date.now() } : t
      )
    };
    commit(next);
  }

  function habitPlus(habitId: string) {
    const next: AppState = {
      ...s,
      habits: s.habits.map((h) => (h.id === habitId ? { ...h, countToday: h.countToday + 1 } : h))
    };
    commit(next);
  }

  function habitMinus(habitId: string) {
    const next: AppState = {
      ...s,
      habits: s.habits.map((h) =>
        h.id === habitId ? { ...h, countToday: Math.max(0, h.countToday - 1) } : h
      )
    };
    commit(next);
  }

  function toggleNotifications(enabled: boolean) {
    const next: AppState = {
      ...s,
      settings: {
        ...s.settings,
        notificationsEnabled: enabled,
        ...(enabled ? {} : { lastDailyBriefDate: undefined, lastDailyNudgeDate: undefined })
      }
    };
    commit(next);
  }

  async function resetToday() {
    await resetState();
    const fresh = buildFresh(today, s);
    await commit(fresh);
  }

  function testNotif() {
    if (!canNotify()) {
      alert("Activez les notifications (permission) d’abord.");
      return;
    }
    new Notification("Life Robot", { body: "Test ✅" });
  }

  return (
    <div className="container">
      <Header />

      <div className="grid">
        <div className="grid" style={{ gridTemplateColumns: "1fr", gap: 12 }}>
          <TodayBoard today={today} tasks={tasks} />
          <TaskList title="Objectifs (aujourd’hui)" tasks={tasks} onToggle={toggleTask} />
        </div>

        <div className="grid" style={{ gridTemplateColumns: "1fr", gap: 12 }}>
          <Habits habits={habits} onHabitPlus={habitPlus} onHabitMinus={habitMinus} />
          <Settings
            state={s}
            onToggleNotifications={toggleNotifications}
            onResetToday={resetToday}
            onTestNotif={testNotif}
          />
        </div>
      </div>
    </div>
  );
}
