interface Props {
  onDismiss: () => void;
  onViewDetails: () => void;
}

export default function AlertBanner({ onDismiss, onViewDetails }: Props) {
  return (
    <div style={{
      background: "color-mix(in srgb, var(--wx-severe) 8%, var(--bg-panel))",
      borderBottom: "1px solid color-mix(in srgb, var(--wx-severe) 35%, transparent)",
      padding: "8px 20px",
      display: "flex",
      alignItems: "center",
      gap: 16,
      flexShrink: 0,
    }}>
      <div style={{
        background: "color-mix(in srgb, var(--wx-severe) 14%, transparent)",
        border: "1px solid color-mix(in srgb, var(--wx-severe) 40%, transparent)",
        borderRadius: 6,
        padding: "3px 9px",
        fontSize: 10.5,
        fontFamily: "JetBrains Mono, monospace",
        color: "var(--wx-severe)",
        fontWeight: 600,
        letterSpacing: 0.4,
        flexShrink: 0,
      }}>
        Severe weather watch
      </div>

      <div style={{ flex: 1, fontSize: 12, color: "var(--text-secondary)", fontFamily: "Inter, sans-serif" }}>
        High thunderstorm probability detected over northern Tamil Nadu and adjoining districts.
      </div>

      <div style={{ display: "flex", gap: 16, flexShrink: 0 }}>
        <div style={{ fontSize: 11, color: "var(--text-muted)" }}>
          <span style={{ color: "var(--wx-severe)", fontWeight: 600 }}>Severity:</span> High
        </div>
        <div style={{ fontSize: 11, color: "var(--text-muted)" }}>
          <span style={{ color: "var(--text-secondary)" }}>Window:</span> Next 1–3 hours
        </div>
        <div style={{ fontSize: 11, color: "var(--text-muted)", fontFamily: "JetBrains Mono, monospace" }}>
          Updated 10:40 IST
        </div>
      </div>

      <button onClick={onViewDetails} style={{
        background: "transparent", border: "1px solid var(--border-bright)",
        borderRadius: 5, color: "var(--text-secondary)", fontSize: 11, fontWeight: 500,
        padding: "4px 11px", cursor: "pointer", flexShrink: 0,
      }}>
        View details
      </button>

      <button
        onClick={onDismiss}
        aria-label="Dismiss alert banner"
        style={{
          background: "transparent", border: "1px solid var(--border-bright)",
          borderRadius: 5, color: "var(--text-muted)", fontSize: 12, width: 24, height: 24,
          cursor: "pointer", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center",
        }}
      >
        ✕
      </button>
    </div>
  );
}
