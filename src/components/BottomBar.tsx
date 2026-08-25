const METRICS = [
  { label: "Thunderstorm Risk", value: "72%", sub: "Next 1 hour",   colorVar: "var(--wx-high)",    spark: [40, 52, 48, 60, 65, 72] },
  { label: "Lightning Risk",    value: "68%", sub: "Next 1 hour",   colorVar: "var(--wx-mod)",     spark: [35, 42, 50, 55, 61, 68] },
  { label: "Storm Cells",       value: "7",   sub: "2 intensifying", colorVar: "var(--wx-severe)",  spark: [3, 4, 5, 5, 6, 7] },
  { label: "Forecast Confidence",value: "91%",sub: "Well calibrated",colorVar: "var(--wx-low)",    spark: [88, 89, 90, 90, 91, 91] },
];

function Sparkline({ data, colorVar }: { data: number[]; colorVar: string }) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const w = 56, h = 20;
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * w;
    const y = h - ((v - min) / range) * h;
    return `${x},${y}`;
  }).join(" ");
  const lastY = h - ((data[data.length - 1] - min) / range) * h;
  return (
    <svg width={w} height={h} style={{ overflow: "visible" }}>
      <polyline points={pts} fill="none" stroke={colorVar} strokeWidth={1.5} strokeLinejoin="round" opacity={0.75} />
      <circle cx={w} cy={lastY} r={2.5} fill={colorVar} />
    </svg>
  );
}

export default function BottomBar() {
  return (
    <div style={{
      display: "flex",
      background: "var(--bg-panel)",
      borderTop: "1px solid var(--border-dim)",
      flexShrink: 0,
      height: 68,
    }}>
      {METRICS.map((m, i) => (
        <div key={m.label} style={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 18px",
          borderRight: i < METRICS.length - 1 ? "1px solid var(--border-dim)" : "none",
        }}>
          <div>
            <div style={{ fontSize: 9, color: "var(--text-muted)", letterSpacing: 0.3, marginBottom: 4 }}>{m.label}</div>
            <div style={{ display: "flex", alignItems: "baseline", gap: 7 }}>
              <span style={{
                fontFamily: "JetBrains Mono, monospace", fontSize: 20, fontWeight: 700,
                color: m.colorVar, lineHeight: 1,
              }}>
                {m.value}
              </span>
              <span style={{ fontSize: 10, color: "var(--text-secondary)" }}>{m.sub}</span>
            </div>
          </div>
          <Sparkline data={m.spark} colorVar={m.colorVar} />
        </div>
      ))}
    </div>
  );
}
