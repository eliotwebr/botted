import { useState } from "react";
import type { AppState } from "../lib/types";

export default function Settings(props: {
  state: AppState;
  onToggleNotifications: (enabled: boolean) => void;
  onResetToday: () => void;
  onTestNotif: () => void;
}) {
  const [perm, setPerm] = useState<NotificationPermission>(
    typeof Notification !== "undefined" ? Notification.permission : "denied"
  );

  async function askPerm() {
    if (typeof Notification === "undefined") {
      alert("Notifications non supportées sur ce navigateur.");
      return;
    }
    const p = await Notification.requestPermission();
    setPerm(p);
    if (p !== "granted") alert("Permission refusée.");
  }

  return (
    <div className="card">
      <div className="row space">
        <h2>Réglages</h2>
        <small>autopilot</small>
      </div>

      <div className="row" style={{ marginTop: 8 }}>
        <button onClick={askPerm}>Autoriser notifs</button>
        <button onClick={props.onTestNotif}>Tester notif</button>
      </div>

      <div className="row" style={{ marginTop: 10 }}>
        <span className="badge">Permission: {perm}</span>

        <button
          className={props.state.settings.notificationsEnabled ? "primary" : ""}
          onClick={() => props.onToggleNotifications(!props.state.settings.notificationsEnabled)}
          disabled={perm !== "granted"}
          title="9h et 21h (best-effort sans serveur)"
        >
          {props.state.settings.notificationsEnabled ? "Notifs: ON" : "Notifs: OFF"}
        </button>

        <button className="ghost" onClick={props.onResetToday} title="Reset du jour">
          Reset jour
        </button>
      </div>

      <small style={{ display: "block", marginTop: 10, color: "var(--muted)" }}>
        Sans serveur, c’est fiable quand l’app est ouverte. Pour 100% “alarme” même app fermée →
        on passe en APK (Capacitor).
      </small>
    </div>
  );
}
