import { openDB } from "idb";
import type { AppState } from "./types";

const DB_NAME = "life_robot_db";
const STORE = "kv";
const KEY = "state_v2";

const DEFAULT_STATE: AppState = {
  version: 2,
  lastDay: "",
  tasks: [],
  habits: [],
  settings: { notificationsEnabled: false }
};

export async function getState(): Promise<AppState> {
  const db = await openDB(DB_NAME, 1, {
    upgrade(db) {
      if (!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE);
    }
  });
  const state = (await db.get(STORE, KEY)) as AppState | undefined;
  return state ?? DEFAULT_STATE;
}

export async function setState(state: AppState): Promise<void> {
  const db = await openDB(DB_NAME, 1);
  await db.put(STORE, state, KEY);
}

export async function resetState(): Promise<void> {
  const db = await openDB(DB_NAME, 1);
  await db.put(STORE, DEFAULT_STATE, KEY);
}
