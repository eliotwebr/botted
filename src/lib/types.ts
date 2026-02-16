export type ProjectKey =
  | "TIKTOK"
  | "SPORT"
  | "QRWIN"
  | "GUITARE"
  | "BIBLE"
  | "SOCIAL"
  | "NUTRITION"
  | "JOB"
  | "ADMIN";

export type TaskKind = "CHECK";
export type Effort = "mini" | "30m" | "60m" | "deep";

export interface Task {
  id: string;
  title: string;
  project: ProjectKey;
  kind: TaskKind;
  effort: Effort;
  completedAt?: number;
  pinned?: boolean;
}

export interface Habit {
  id: string;
  title: string;
  project: ProjectKey;
  targetDaily: number;
  countToday: number;
}

export interface Settings {
  notificationsEnabled: boolean;
  lastDailyBriefDate?: string;   // YYYY-MM-DD (9h)
  lastDailyNudgeDate?: string;   // YYYY-MM-DD (21h)
}

export interface AppState {
  version: number;
  lastDay: string;
  tasks: Task[];
  habits: Habit[];
  settings: Settings;
}
