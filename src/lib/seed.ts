import type { Habit, Task } from "./types";
import { todayISO } from "./date";

export function seedHabits(): Habit[] {
  return [
    { id: "h_guitare", title: "Guitare (15–30 min)", project: "GUITARE", targetDaily: 1, log: {} },
    { id: "h_bible", title: "Bible / prière (10–20 min)", project: "BIBLE", targetDaily: 1, log: {} },
    { id: "h_social", title: "1 contact social (appel/vocal)", project: "SOCIAL", targetDaily: 1, log: {} },
    { id: "h_nutri", title: "Nutrition protéinée + équilibrée", project: "NUTRITION", targetDaily: 1, log: {} }
  ];
}

export function seedTodayTasks(): Task[] {
  const day = todayISO();
  return [
    {
      id: "t_pillar_tiktok",
      title: "TikTok: publier 1 short (batch/templated)",
      project: "TIKTOK",
      kind: "TASK",
      effort: "60m",
      createdAt: Date.now(),
      scheduledFor: day,
      pinned: true
    },
    {
      id: "t_pillar_sport",
      title: "Sport: séance (skill muscle-up + force/hypertrophie)",
      project: "SPORT",
      kind: "BLOCK",
      effort: "deep",
      createdAt: Date.now(),
      scheduledFor: day,
      pinned: true
    },
    {
      id: "t_qrwin_block",
      title: "QRwin (MVP): 90–120 min (prospection / offre / suivi)",
      project: "QRWIN",
      kind: "BLOCK",
      effort: "deep",
      createdAt: Date.now(),
      scheduledFor: day
    }
  ];
}
