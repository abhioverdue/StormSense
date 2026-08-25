interface Props {
  activeLayer: string;
  setActiveLayer: (l: string) => void;
  timeOffset: number;
  setTimeOffset: (t: number) => void;
}

const LAYERS = [
  { id: "storm",     label: "Storm Probability" },
  { id: "lightning", label: "Lightning Density" },
  { id: "radar",     label: "Radar Reflectivity" },
  { id: "satellite", label: "Satellite IR" },
  { id: "wind",      label: "Wind" },
  { id: "districts", label: "District Boundaries" },
];

const TIME_STEPS = [
  { offset: 0,   label: "NOW" },
  { offset: 30,  label: "+30 min" },
  { offset: 60,  label: "+1 hr" },
  { offset: 120, label: "+2 hr" },
  { offset: 180, label: "+3 hr" },
];

const CELL_BADGES = [
  { label: "EXT", color: "var(--wx-extreme)" },
  { label: "SEV", color: "var(--wx-severe)" },
  { label: "SEV", color: "var(--wx-severe)" },
  { label: "MOD", color: "var(--wx-high)" },
  { label: "MOD", color: "var(--wx-high)" },
  { label: "LOW", color: "var(--wx-low)" },
  { label: "LOW", color: "var(--wx-low)" },
];

export default function Sidebar({ activeLayer, setActiveLayer, timeOffset, setTimeOffset }: Props) {
  return (
    <div style={{
      width: 188,
      background: "var(--bg-panel)",
      borderRight: "1px solid var(--border-dim)",
      display: "flex",
      flexDirection: "column",
      flexShrink: 0,
      overflow: "hidden",
    }}>
      {/* Layers */}
      <div style={{ padding: "13px 11px 8px" }}>
        <div style={{ fontSize: 9, letterSpacing: 1.2, color: "var(--text-muted)", marginBottom: 8 }}>MAP LAYERS</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 1 }}>
          {LAYERS.map((layer) => {
            const active = activeLayer === layer.id;
            return (
              <button
                key={layer.id}
                onClick={() => setActiveLayer(layer.id)}
                style={{
                  display: "flex", alignItems: "center", gap: 8,
                  background: active ? "var(--accent-dim)" : "transparent",
                  border: "1px solid",
                  borderColor: active ? "var(--accent-border)" : "transparent",
                  borderRadius: 3, padding: "5px 9px", cursor: "pointer", textAlign: "left",
                }}
              >
                <div style={{
                  width: 5, height: 5, borderRadius: "50%", flexShrink: 0,
                  background: active ? "var(--accent)" : "var(--border-bright)",
                }} />
                <span style={{
                  fontSize: 11, fontFamily: "Inter, sans-serif",
                  color: active ? "var(--accent)" : "var(--text-secondary)",
                  fontWeight: active ? 500 : 400,
                }}>
                  {layer.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div style={{ margin: "6px 11px", borderTop: "1px solid var(--border-dim)" }} />

      {/* Time */}
      <div style={{ padding: "0 11px" }}>
        <div style={{ fontSize: 9, letterSpacing: 1.2, color: "var(--text-muted)", marginBottom: 8 }}>FORECAST TIME</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {TIME_STEPS.map((ts) => {
            const active = timeOffset === ts.offset;
            return (
              <button
                key={ts.offset}
                onClick={() => setTimeOffset(ts.offset)}
                style={{
                  background: active ? "var(--accent-dim)" : "var(--bg-card)",
                  border: `1px solid ${active ? "var(--accent-border)" : "var(--border-dim)"}`,
                  borderRadius: 3, padding: "5px 10px", cursor: "pointer",
                  display: "flex", justifyContent: "space-between", alignItems: "center",
                }}
              >
                <span style={{
                  fontFamily: "JetBrains Mono, monospace", fontSize: 11,
                  color: active ? "var(--accent)" : "var(--text-secondary)",
                  fontWeight: active ? 600 : 400,
                }}>
                  {ts.label}
                </span>
                {active && (
                  <div style={{ width: 4, height: 4, borderRadius: "50%", background: "var(--accent)" }} />
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div style={{ flex: 1 }} />

      {/* Cell summary */}
      <div style={{
        margin: "0 11px 11px",
        background: "var(--bg-card)",
        border: "1px solid var(--border-dim)",
        borderRadius: 4,
        padding: "10px 12px",
      }}>
        <div style={{ fontSize: 9, letterSpacing: 1, color: "var(--text-muted)", marginBottom: 5 }}>ACTIVE CELLS</div>
        <div style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 24, color: "var(--wx-severe)", fontWeight: 700, lineHeight: 1 }}>7</div>
        <div style={{ fontSize: 10, color: "var(--text-secondary)", marginTop: 3 }}>2 extreme / severe</div>
        <div style={{ marginTop: 8, display: "flex", flexWrap: "wrap", gap: 3 }}>
          {CELL_BADGES.map((b, i) => (
            <div key={i} style={{
              fontSize: 7, padding: "2px 4px", borderRadius: 2, letterSpacing: 0.3,
              color: b.color, border: `1px solid ${b.color}44`,
              background: `${b.color}12`,
            }}>{b.label}</div>
          ))}
        </div>
      </div>
    </div>
  );
}
