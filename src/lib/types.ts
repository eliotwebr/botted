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

export type TaskKind = "TASK" | "HABIT" | "BLOCK";
export type Effort = "10s" | "2m" | "15m" | "60m" | "deep";

export interface Task {
  id: string;
  title: string;
  project: ProjectKey;
  kind: TaskKind;
  effort: Effort;
  notes?: string;
  createdAt: number;
  scheduledFor: string; // YYYY-MM-DD
  completedAt?: number;
  pinned?: boolean;
}

export interface Habit {
  id: string;
  title: string;
  project: ProjectKey;
  targetDaily: number;
  log: Record<string, number>; // YYYY-MM-DD -> count
}

export interface AppState {
  version: number;
  tasks: Task[];
  habits: Habit[];
  streakDays: Record<string, true>;
}
