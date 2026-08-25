import type { Screen } from "../App";

const ALERTS = [
  {
    id: "a1", severity: "EXTREME", type: "Lightning Risk",     district: "Villupuram District",  probability: 91, time: "10:55–12:00 IST", varKey: "extreme", cellId: "S-115",
  },
  {
    id: "a2", severity: "HIGH",    type: "Thunderstorm",       district: "Chengalpattu District", probability: 87, time: "11:15–12:30 IST", varKey: "severe", cellId: "S-104",
  },
  {
    id: "a3", severity: "HIGH",    type: "Thunderstorm",       district: "Tiruvallur District",   probability: 78, time: "11:00–12:00 IST", varKey: "severe", cellId: "S-107",
  },
  {
    id: "a4", severity: "MOD",     type: "Storm Development",  district: "Kanchipuram District",  probability: 58, time: "11:30–13:00 IST", varKey: "high", cellId: "S-112",
  },
];

interface Props {
  setScreen: (s: Screen) => void;
  onViewOnMap: (cellId: string) => void;
}

export default function AlertPanel({ setScreen, onViewOnMap }: Props) {
  return (
    <div style={{
      width: 232,
      background: "var(--bg-panel)",
      borderLeft: "1px solid var(--border-dim)",
      display: "flex",
      flexDirection: "column",
      flexShrink: 0,
      overflow: "hidden",
    }}>
      <div style={{
        padding: "13px 14px 10px",
        borderBottom: "1px solid var(--border-dim)",
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        <span style={{ fontFamily: "Manrope, sans-serif", fontWeight: 700, fontSize: 13, color: "var(--text-primary)" }}>
          Active alerts
        </span>
        <span style={{
          background: "color-mix(in srgb, var(--wx-severe) 12%, transparent)",
          border: "1px solid color-mix(in srgb, var(--wx-severe) 32%, transparent)",
          borderRadius: 5, fontSize: 10.5, padding: "1px 7px",
          color: "var(--wx-severe)", fontFamily: "JetBrains Mono, monospace", fontWeight: 600,
        }}>
          {ALERTS.length}
        </span>
      </div>

      <div style={{ flex: 1, overflowY: "auto", padding: "10px" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {ALERTS.map((alert) => (
            <AlertCard key={alert.id} alert={alert} onViewOnMap={onViewOnMap} />
          ))}
        </div>
      </div>

      <div style={{ padding: "10px", borderTop: "1px solid var(--border-dim)" }}>
        <button
          onClick={() => setScreen("alerts")}
          style={{
            width: "100%",
            background: "var(--accent-dim)",
            border: "1px solid var(--accent-border)",
            borderRadius: 6,
            color: "var(--accent)",
            fontFamily: "Manrope, sans-serif",
            fontWeight: 700, fontSize: 12.5, padding: "8px 0", cursor: "pointer",
          }}
        >
          + Create alert
        </button>
      </div>
    </div>
  );
}

function AlertCard({ alert, onViewOnMap }: { alert: typeof ALERTS[0]; onViewOnMap: (cellId: string) => void }) {
  const colorVar = `var(--wx-${alert.varKey})`;
  return (
    <div style={{
      background: "var(--bg-card)",
      border: "1px solid var(--border-dim)",
      borderLeft: `3px solid ${colorVar}`,
      borderRadius: "0 6px 6px 0",
      padding: "10px 11px",
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 5 }}>
        <div style={{ width: 5, height: 5, borderRadius: "50%", background: colorVar }} />
        <span style={{ fontSize: 10, fontFamily: "JetBrains Mono, monospace", color: colorVar, fontWeight: 600, letterSpacing: 0.3 }}>
          {alert.severity}
        </span>
      </div>
      <div style={{ fontSize: 12.5, fontWeight: 700, color: "var(--text-primary)", fontFamily: "Manrope, sans-serif", marginBottom: 2 }}>
        {alert.type}
      </div>
      <div style={{ fontSize: 11, color: "var(--text-secondary)", marginBottom: 5 }}>{alert.district}</div>
      <div style={{ display: "flex", gap: 8, marginBottom: 5 }}>
        <span style={{ fontSize: 10, color: "var(--text-muted)" }}>Prob</span>
        <span style={{ fontSize: 10, fontFamily: "JetBrains Mono, monospace", color: colorVar, fontWeight: 600 }}>{alert.probability}%</span>
      </div>
      <div style={{ fontSize: 10, color: "var(--text-muted)", fontFamily: "JetBrains Mono, monospace", marginBottom: 8 }}>
        {alert.time}
      </div>
      <button
        onClick={() => onViewOnMap(alert.cellId)}
        style={{
          width: "100%", background: "transparent",
          border: "1px solid var(--border-dim)", borderRadius: 5,
          color: "var(--text-secondary)", fontSize: 10.5, fontFamily: "Inter, sans-serif", fontWeight: 500,
          padding: "4px 0", cursor: "pointer",
        }}
      >
        View on map
      </button>
    </div>
  );
}
