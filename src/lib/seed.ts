import type { Habit, Task } from "./types";

function dayIndex(dateISO: string) {
  const [y, m, d] = dateISO.split("-").map(Number);
  const dt = new Date(y, m - 1, d);
  return Math.floor(dt.getTime() / 86400000);
}

function dow(dateISO: string) {
  const [y, m, d] = dateISO.split("-").map(Number);
  return new Date(y, m - 1, d).getDay(); // 0=Dim ... 6=Sam
}

function cycle4(dateISO: string) {
  return dayIndex(dateISO) % 4; // 0..3
}

export function seedHabits(): Habit[] {
  return [
    { id: "h_guitare", title: "Guitare — 30 min", project: "GUITARE", targetDaily: 1, countToday: 0 },
    { id: "h_bible", title: "Bible / prière — 10–20 min", project: "BIBLE", targetDaily: 1, countToday: 0 },
    { id: "h_social", title: "1 appel (1 personne minimum)", project: "SOCIAL", targetDaily: 1, countToday: 0 },
    { id: "h_nutri", title: "Nutrition propre + protéinée (éco)", project: "NUTRITION", targetDaily: 1, countToday: 0 }
  ];
}

export function seedTodayTasks(todayISO: string): Task[] {
  const w = dow(todayISO);
  const isSunday = w === 0;

  // TikTok RM cycle
  const c = cycle4(todayISO);
  // cycle mapping:
  // 0 = publication
  // 1 = prepa (et alerte "demain tournage")
  // 2 = tournage
  // 3 = montage + préparation publication
  const isPublishDay = c === 0;
  const isPrepDay = c === 1;
  const isShootDay = c === 2;
  const isEditDay = c === 3;

  const tasks: Task[] = [];

  // SPORT 6/7 (pas dimanche)
  if (!isSunday) {
    tasks.push({
      id: "t_sport",
      title: "SPORT — séance (muscle-up + force + volume)",
      project: "SPORT",
      kind: "CHECK",
      effort: "deep",
      pinned: true
    });
  } else {
    // dimanche: récupération active
    tasks.push({
      id: "t_sport_recovery",
      title: "SPORT — récupération (mobilité / marche / étirements 20–30 min)",
      project: "SPORT",
      kind: "CHECK",
      effort: "30m",
      pinned: true
    });
  }

  // QRWIN: dev app 1h30 tous les jours
  tasks.push({
    id: "t_qrwin_dev",
    title: "QRWIN — dev MVP (1h30) : une feature / bugfix concret",
    project: "QRWIN",
    kind: "CHECK",
    effort: "deep"
  });

  // JOB (optionnel à cocher si jour travaillé)
  tasks.push({
    id: "t_job",
    title: "JOB — journée de travail (si aujourd’hui)",
    project: "JOB",
    kind: "CHECK",
    effort: "deep"
  });

  // TikTok (RM) — un seul “projet”, tâches variables
  if (isPublishDay) {
    tasks.push({
      id: "t_rm_publish",
      title: "TikTok (RM) — PUBLICATION : poster + titre + cover + hashtags + 10 min réponses com",
      project: "TIKTOK",
      kind: "CHECK",
      effort: "60m",
      pinned: true
    });
  }

  if (isPrepDay) {
    // alerte veille tournage
    tasks.push({
      id: "t_rm_alert",
      title: "⚠ TikTok (RM) — demain TOURNAGE (préparez spot/tenue/charge batterie)",
      project: "TIKTOK",
      kind: "CHECK",
      effort: "mini",
      pinned: true
    });

    tasks.push({
      id: "t_rm_prep",
      title: "TikTok (RM) — PRÉPA : 3 idées + 1 script + hook + plan (checklist tournage)",
      project: "TIKTOK",
      kind: "CHECK",
      effort: "60m",
      pinned: true
    });
  }

  if (isShootDay) {
    tasks.push({
      id: "t_rm_shoot",
      title: "TikTok (RM) — TOURNAGE : 1 session (plusieurs clips) + 1 mini vlog social",
      project: "TIKTOK",
      kind: "CHECK",
      effort: "deep",
      pinned: true
    });
  }

  if (isEditDay) {
    tasks.push({
      id: "t_rm_edit",
      title: "TikTok (RM) — MONTAGE : 1 short (≤ 2h) + export + upload en brouillon",
      project: "TIKTOK",
      kind: "CHECK",
      effort: "deep",
      pinned: true
    });
  }

  return tasks;
}
