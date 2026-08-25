import type { StormCell } from "../components/StormMap";
import type { Screen } from "../App";

interface Props {
  cell: StormCell | null;
  onBack: () => void;
  setScreen: (s: Screen) => void;
  isDark: boolean;
}

const DEFAULT_CELL: StormCell = {
  id: "S-104", lat: 12.52, lng: 79.8, probability: 87, lightningProb: 72,
  direction: "NE", speed: 32, eta: 42, intensity: "severe",
};

const SIGNALS = [
  { label: "Radar Echo Growth",          pct: 92, colorVar: "var(--accent)" },
  { label: "Satellite IR Cooling",       pct: 84, colorVar: "var(--wx-extreme)" },
  { label: "Lightning Density Increase", pct: 79, colorVar: "var(--wx-mod)" },
  { label: "Atmospheric Instability",    pct: 71, colorVar: "var(--wx-high)" },
];

const INTENSITY_COLOR_VAR: Record<string, string> = {
  low:      "var(--wx-low)",
  moderate: "var(--wx-high)",
  severe:   "var(--wx-severe)",
  extreme:  "var(--wx-extreme)",
};

export default function Screen2StormAnalysis({ cell, onBack, setScreen }: Props) {
  const c = cell ?? DEFAULT_CELL;
  const colorVar = INTENSITY_COLOR_VAR[c.intensity];

  return (
    <div style={{ display: "flex", height: "100%", overflow: "hidden" }}>
      {/* Left — schematic radar view */}
      <div style={{
        flex: 1, background: "var(--bg-navy)", position: "relative",
        display: "flex", alignItems: "center", justifyContent: "center",
        borderRight: "1px solid var(--border-dim)",
      }}>
        <RadarSchematic cell={c} colorVar={colorVar} />

        <button onClick={onBack} style={{
          position: "absolute", top: 12, left: 12, zIndex: 10,
          background: "var(--bg-panel)", border: "1px solid var(--border-dim)",
          borderRadius: 3, color: "var(--text-secondary)", fontSize: 11,
          padding: "5px 12px", cursor: "pointer", fontFamily: "Inter, sans-serif",
        }}>
          ← Live Command
        </button>

        <div style={{
          position: "absolute", bottom: 16, left: 16,
          fontSize: 9, color: "var(--text-muted)", fontFamily: "JetBrains Mono, monospace",
        }}>
          RADAR SCHEMATIC · 40 km / ring
        </div>
      </div>

      {/* Right panel */}
      <div style={{
        width: 352, background: "var(--bg-panel)", overflowY: "auto",
        padding: "18px", display: "flex", flexDirection: "column", gap: 14,
      }}>
        <div>
          <div style={{ fontSize: 9, color: "var(--text-muted)", letterSpacing: 1.2, marginBottom: 3 }}>STORM CELL</div>
          <div style={{ fontFamily: "Manrope, sans-serif", fontSize: 26, fontWeight: 700, color: "var(--text-primary)" }}>
            {c.id}
          </div>
          <div style={{ fontSize: 11, color: "var(--text-secondary)" }}>Detailed AI Analysis</div>
        </div>

        {/* Status */}
        <div style={{
          background: "var(--bg-card)", border: "1px solid var(--border-dim)",
          borderLeft: `3px solid ${colorVar}`, borderRadius: "0 4px 4px 0", padding: "13px",
        }}>
          <div style={{ fontSize: 9, letterSpacing: 1, color: "var(--text-muted)", marginBottom: 6 }}>CURRENT STATUS</div>
          <div style={{ fontFamily: "Manrope, sans-serif", fontSize: 16, fontWeight: 700, color: colorVar, marginBottom: 12 }}>
            INTENSIFYING
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px 0" }}>
            {[
              { label: "Thunderstorm Prob.", value: `${c.probability}%`, colorVar: "var(--wx-severe)" },
              { label: "Lightning Prob.",    value: `${c.lightningProb}%`, colorVar: "var(--wx-mod)" },
              { label: "Intensity",          value: c.intensity.toUpperCase(), colorVar },
              { label: "Movement",           value: `${c.direction} · ${c.speed} km/h`, colorVar: "var(--accent)" },
              { label: "Estimated Arrival",  value: `${c.eta} min`, colorVar: "var(--wx-high)" },
              { label: "Grid Reference",     value: `${c.lat.toFixed(2)}N ${c.lng.toFixed(2)}E`, colorVar: "var(--text-secondary)" },
            ].map((item) => (
              <div key={item.label}>
                <div style={{ fontSize: 9, color: "var(--text-muted)", marginBottom: 2 }}>{item.label}</div>
                <div style={{ fontSize: 12, fontFamily: "JetBrains Mono, monospace", color: item.colorVar, fontWeight: 600 }}>
                  {item.value}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* AI signals */}
        <div style={{ background: "var(--bg-card)", border: "1px solid var(--border-dim)", borderRadius: 4, padding: "13px" }}>
          <div style={{ fontSize: 9, letterSpacing: 1, color: "var(--text-muted)", marginBottom: 12 }}>
            WHY STORMSENSE PREDICTS THIS EVENT
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {SIGNALS.map((sig) => (
              <div key={sig.label}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 3 }}>
                  <span style={{ fontSize: 11, color: "var(--text-secondary)" }}>{sig.label}</span>
                  <span style={{ fontSize: 11, fontFamily: "JetBrains Mono, monospace", color: sig.colorVar, fontWeight: 600 }}>
                    {sig.pct}%
                  </span>
                </div>
                <div style={{ height: 3, background: "var(--border-dim)", borderRadius: 2, overflow: "hidden" }}>
                  <div style={{
                    height: "100%", width: `${sig.pct}%`, borderRadius: 2,
                    background: sig.colorVar, opacity: 0.8,
                  }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Interpretation */}
        <div style={{
          background: "var(--accent-dim)", border: "1px solid var(--accent-border)",
          borderRadius: 4, padding: "11px 13px",
        }}>
          <div style={{ fontSize: 9, letterSpacing: 1, color: "var(--accent)", marginBottom: 7 }}>AI INTERPRETATION</div>
          <div style={{ fontSize: 11, color: "var(--text-secondary)", lineHeight: 1.65 }}>
            Rapid radar echo growth combined with satellite cloud-top cooling and increasing
            lightning density indicates strengthening convection. Atmospheric instability
            (CAPE: 1840 J/kg) supports continued intensification over the next 45–90 minutes.
          </div>
        </div>

        {/* Actions */}
        <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
          <button onClick={() => setScreen("alerts")} style={{
            background: "color-mix(in srgb, var(--wx-severe) 10%, transparent)", border: "1px solid color-mix(in srgb, var(--wx-severe) 35%, transparent)",
            borderRadius: 6, color: "var(--wx-severe)", fontFamily: "Manrope, sans-serif",
            fontWeight: 700, fontSize: 12.5, padding: "9px", cursor: "pointer", letterSpacing: 0.2,
          }}>
            Dispatch alert for {c.id}
          </button>
          <button onClick={() => setScreen("fusion")} style={{
            background: "var(--accent-dim)", border: "1px solid var(--accent-border)",
            borderRadius: 6, color: "var(--accent)", fontFamily: "Manrope, sans-serif",
            fontWeight: 600, fontSize: 12, padding: "7px", cursor: "pointer",
          }}>
            View in data fusion
          </button>
        </div>
      </div>
    </div>
  );
}

function RadarSchematic({ cell, colorVar }: { cell: StormCell; colorVar: string }) {
  return (
    <div style={{ position: "relative", width: 320, height: 320 }}>
      {[1, 2, 3, 4].map((r) => (
        <div key={r} style={{
          position: "absolute", borderRadius: "50%",
          border: "1px solid var(--border-dim)",
          width: r * 76, height: r * 76,
          top: "50%", left: "50%", transform: "translate(-50%, -50%)",
        }} />
      ))}
      <div style={{ position: "absolute", top: "50%", left: 0, right: 0, height: 1, background: "var(--border-dim)" }} />
      <div style={{ position: "absolute", left: "50%", top: 0, bottom: 0, width: 1, background: "var(--border-dim)" }} />

      {/* Heat blobs */}
      <div style={{
        position: "absolute", top: "38%", left: "44%",
        width: 110, height: 95, borderRadius: "50%",
        background: `radial-gradient(ellipse, ${colorVar}cc 0%, ${colorVar}88 30%, ${colorVar}22 65%, transparent 100%)`,
        filter: "blur(10px)",
      }} />
      <div style={{
        position: "absolute", top: "54%", left: "29%",
        width: 80, height: 68, borderRadius: "50%",
        background: `radial-gradient(ellipse, var(--wx-severe)99 0%, var(--wx-severe)44 45%, transparent 100%)`,
        filter: "blur(7px)",
      }} />

      {/* Storm marker */}
      <div style={{
        position: "absolute", top: "46%", left: "51%",
        width: 18, height: 18, borderRadius: "50%",
        border: `2px solid ${colorVar}`,
        boxShadow: `0 0 10px ${colorVar}88`,
        display: "flex", alignItems: "center", justifyContent: "center",
      }}>
        <div style={{ width: 5, height: 5, borderRadius: "50%", background: colorVar }} />
      </div>

      {/* Arrow */}
      <div style={{ position: "absolute", top: "34%", left: "61%", fontSize: 18, color: colorVar, opacity: 0.75 }}>
        ↗
      </div>

      {/* Label */}
      <div style={{
        position: "absolute", top: "37%", left: "52%",
        background: "var(--bg-panel)", border: `1px solid ${colorVar}44`,
        borderRadius: 2, padding: "2px 6px", fontSize: 9,
        fontFamily: "JetBrains Mono, monospace", color: colorVar,
      }}>
        {cell.id}
      </div>
    </div>
  );
}
