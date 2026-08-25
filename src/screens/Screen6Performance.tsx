import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const METRICS = [
  { label: "Probability of Detection", code: "POD", value: 0.86, colorVar: "var(--wx-low)",    desc: "True alarm rate",       invert: false },
  { label: "False Alarm Ratio",        code: "FAR", value: 0.18, colorVar: "var(--accent)",    desc: "False alarm fraction",  invert: true  },
  { label: "Critical Success Index",   code: "CSI", value: 0.74, colorVar: "var(--wx-mod)",    desc: "Overall skill score",   invert: false },
];

const COMPARISON = [
  { name: "Radar Only",          csi: 0.61, pod: 0.71, far: 0.28, colorVar: "var(--text-muted)" },
  { name: "Satellite Only",      csi: 0.56, pod: 0.66, far: 0.33, colorVar: "var(--text-secondary)" },
  { name: "StormSense Fusion",   csi: 0.74, pod: 0.86, far: 0.18, colorVar: "var(--wx-low)" },
];

const CALIBRATION = Array.from({ length: 11 }, (_, i) => ({
  forecast: i * 10,
  observed: Math.min(100, Math.round(i * 10 + (i % 3 === 0 ? 3 : i % 3 === 1 ? -2 : 1))),
  perfect:  i * 10,
}));

export default function Screen6Performance({ isDark: _isDark }: { isDark: boolean }) {
  const gridColor = "var(--border-dim)";
  const tickColor = "var(--text-muted)";

  return (
    <div style={{ height: "100%", overflowY: "auto", padding: "18px 22px" }}>
      <div style={{ marginBottom: 20 }}>
        <div style={{ fontSize: 9, color: "var(--text-muted)", letterSpacing: 1.2, marginBottom: 3 }}>SCREEN 6</div>
        <div style={{ fontFamily: "Manrope, sans-serif", fontSize: 26, fontWeight: 700, color: "var(--text-primary)" }}>Forecast Performance</div>
        <div style={{ fontSize: 12, color: "var(--text-secondary)" }}>
          Validation Mode · Historical IMD storm events · Lead time 1–3 hours
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12, marginBottom: 20 }}>
        {METRICS.map((m) => (
          <div key={m.code} style={{
            background: "var(--bg-card)", border: "1px solid var(--border-dim)", borderRadius: 5, padding: "18px",
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
              <div>
                <div style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 10, color: m.colorVar, letterSpacing: 0.8, marginBottom: 3 }}>
                  {m.code}
                </div>
                <div style={{ fontSize: 11, color: "var(--text-secondary)" }}>{m.label}</div>
              </div>
              <div style={{
                fontSize: 8, color: "var(--text-muted)", border: "1px solid var(--border-dim)",
                borderRadius: 2, padding: "2px 6px", letterSpacing: 0.3,
              }}>
                {m.invert ? "LOWER = BETTER" : "HIGHER = BETTER"}
              </div>
            </div>
            <div style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 38, fontWeight: 700, color: m.colorVar, lineHeight: 1 }}>
              {m.value.toFixed(2)}
            </div>
            <div style={{ marginTop: 12, height: 3, background: "var(--border-dim)", borderRadius: 2 }}>
              <div style={{
                height: "100%", borderRadius: 2,
                width: `${m.invert ? (1 - m.value) * 100 : m.value * 100}%`,
                background: m.colorVar, opacity: 0.8,
              }} />
            </div>
            <div style={{ fontSize: 10, color: "var(--text-muted)", marginTop: 5 }}>{m.desc}</div>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
        {/* Comparison */}
        <div style={{ background: "var(--bg-panel)", border: "1px solid var(--border-dim)", borderRadius: 5, padding: "16px" }}>
          <div style={{ fontSize: 9, letterSpacing: 1.2, color: "var(--text-muted)", marginBottom: 14 }}>
            SINGLE-SOURCE VS FUSION
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {COMPARISON.map((c) => (
              <div key={c.name}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                  <span style={{ fontSize: 12, color: c.colorVar, fontWeight: 500 }}>{c.name}</span>
                  <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 12, color: c.colorVar }}>CSI {c.csi}</span>
                </div>
                <div style={{ height: 5, background: "var(--border-dim)", borderRadius: 3 }}>
                  <div style={{ height: "100%", borderRadius: 3, width: `${c.csi * 100}%`, background: c.colorVar, opacity: 0.85 }} />
                </div>
                <div style={{ display: "flex", gap: 12, marginTop: 4 }}>
                  <span style={{ fontSize: 9, color: "var(--text-muted)" }}>POD: <span style={{ color: c.colorVar }}>{c.pod}</span></span>
                  <span style={{ fontSize: 9, color: "var(--text-muted)" }}>FAR: <span style={{ color: c.colorVar }}>{c.far}</span></span>
                </div>
              </div>
            ))}
          </div>
          <div style={{
            marginTop: 14, padding: "9px 11px",
            background: "color-mix(in srgb, var(--wx-low) 6%, transparent)", border: "1px solid color-mix(in srgb, var(--wx-low) 22%, transparent)",
            borderRadius: 3, fontSize: 10, color: "var(--wx-low)",
          }}>
            StormSense Fusion achieves +21% CSI improvement over radar-only baseline
          </div>
        </div>

        {/* Calibration */}
        <div style={{ background: "var(--bg-panel)", border: "1px solid var(--border-dim)", borderRadius: 5, padding: "16px" }}>
          <div style={{ fontSize: 9, letterSpacing: 1.2, color: "var(--text-muted)", marginBottom: 4 }}>RELIABILITY / CALIBRATION</div>
          <div style={{ fontSize: 10, color: "var(--text-secondary)", marginBottom: 14 }}>
            Predicted probability vs observed frequency
          </div>
          <ResponsiveContainer width="100%" height={170}>
            <LineChart data={CALIBRATION} margin={{ top: 5, right: 10, bottom: 5, left: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
              <XAxis
                dataKey="forecast"
                tick={{ fill: tickColor, fontSize: 9, fontFamily: "JetBrains Mono, monospace" }}
                tickFormatter={(v: number) => `${v}%`}
                axisLine={{ stroke: gridColor }} tickLine={false}
              />
              <YAxis
                tick={{ fill: tickColor, fontSize: 9, fontFamily: "JetBrains Mono, monospace" }}
                axisLine={false} tickLine={false}
                tickFormatter={(v: number) => `${v}%`}
              />
              <Tooltip
                contentStyle={{ background: "var(--bg-panel)", border: "1px solid var(--border-bright)", borderRadius: 3, fontSize: 10 }}
                labelFormatter={(v) => `Forecast: ${v}%`}
                formatter={(v) => [`${v}%`]}
              />
              <Line type="monotone" dataKey="perfect"  stroke={gridColor}         strokeWidth={1} strokeDasharray="4 4" dot={false} />
              <Line type="monotone" dataKey="observed" stroke="var(--wx-low)"    strokeWidth={2} dot={{ fill: "var(--wx-low)", r: 2 }} />
            </LineChart>
          </ResponsiveContainer>
          <div style={{ fontSize: 9, color: "var(--text-muted)", marginTop: 7, textAlign: "center" }}>
            Observed frequency closely tracks forecast probability — well-calibrated model
          </div>
        </div>
      </div>
    </div>
  );
}
