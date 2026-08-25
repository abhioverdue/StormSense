import { useState } from "react";
import TopNav from "./components/TopNav";
import Sidebar from "./components/Sidebar";
import AlertPanel from "./components/AlertPanel";
import AlertBanner from "./components/AlertBanner";
import BottomBar from "./components/BottomBar";
import StormMap, { STORM_CELLS } from "./components/StormMap";
import Screen2StormAnalysis from "./screens/Screen2StormAnalysis";
import Screen3DataFusion from "./screens/Screen3DataFusion";
import Screen4Forecast from "./screens/Screen4Forecast";
import Screen5AlertDispatch from "./screens/Screen5AlertDispatch";
import Screen6Performance from "./screens/Screen6Performance";
import Screen7SystemStatus from "./screens/Screen7SystemStatus";
import type { StormCell } from "./components/StormMap";

export type Screen = "live" | "analysis" | "fusion" | "forecast" | "alerts" | "performance" | "system";

const NAV_ITEMS: { id: Screen; label: string }[] = [
  { id: "live",        label: "Live Command" },
  { id: "analysis",   label: "Storm Analysis" },
  { id: "fusion",     label: "Data Fusion" },
  { id: "forecast",   label: "3-Hr Forecast" },
  { id: "alerts",     label: "Alert Center" },
  { id: "performance",label: "Performance" },
  { id: "system",     label: "System Health" },
];

export default function App() {
  const [screen, setScreen] = useState<Screen>("live");
  const [selectedCell, setSelectedCell] = useState<StormCell | null>(null);
  const [activeLayer, setActiveLayer] = useState("storm");
  const [timeOffset, setTimeOffset] = useState(0);
  const [isDark, setIsDark] = useState(false);
  const [bannerDismissed, setBannerDismissed] = useState(false);

  const handleCellClick = (cell: StormCell) => {
    setSelectedCell(cell);
    setScreen("analysis");
  };

  const handleViewCellOnMap = (cellId: string) => {
    const cell = STORM_CELLS.find((c) => c.id === cellId) ?? null;
    setSelectedCell(cell);
    setScreen("live");
  };

  return (
    <div
      data-theme={isDark ? "dark" : "light"}
      style={{
        background: "var(--bg-navy)",
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        transition: "background 0.2s",
        fontFamily: "Inter, sans-serif",
      }}
    >
      <TopNav
        screen={screen}
        setScreen={setScreen}
        navItems={NAV_ITEMS}
        isDark={isDark}
        toggleTheme={() => setIsDark((d) => !d)}
      />

      {screen === "live" && !bannerDismissed && (
        <AlertBanner onDismiss={() => setBannerDismissed(true)} onViewDetails={() => setScreen("alerts")} />
      )}

      <div style={{ flex: 1, overflow: "hidden", position: "relative" }}>
        {screen === "live" && (
          <div style={{ display: "flex", height: "100%", overflow: "hidden" }}>
            <Sidebar
              activeLayer={activeLayer}
              setActiveLayer={setActiveLayer}
              timeOffset={timeOffset}
              setTimeOffset={setTimeOffset}
            />

            <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
              <div style={{ flex: 1, position: "relative", overflow: "hidden" }}>
                <StormMap
                  activeLayer={activeLayer}
                  timeOffset={timeOffset}
                  onCellClick={handleCellClick}
                  selectedCell={selectedCell?.id ?? null}
                  isDark={isDark}
                />
                <MapBadge />
                <Legend />
              </div>
              <BottomBar />
            </div>

            <AlertPanel setScreen={setScreen} onViewOnMap={handleViewCellOnMap} />
          </div>
        )}

        {screen === "analysis"   && <Screen2StormAnalysis cell={selectedCell} onBack={() => setScreen("live")} setScreen={setScreen} isDark={isDark} />}
        {screen === "fusion"     && <Screen3DataFusion isDark={isDark} />}
        {screen === "forecast"   && <Screen4Forecast isDark={isDark} />}
        {screen === "alerts"     && <Screen5AlertDispatch isDark={isDark} />}
        {screen === "performance"&& <Screen6Performance isDark={isDark} />}
        {screen === "system"     && <Screen7SystemStatus isDark={isDark} />}
      </div>
    </div>
  );
}


function MapBadge() {
  return (
    <div style={{
      position: "absolute", top: 12, left: "50%", transform: "translateX(-50%)", zIndex: 1000,
      background: "var(--bg-panel)", border: "1px solid var(--border-dim)",
      backdropFilter: "blur(8px)", borderRadius: 8, padding: "5px 14px",
      display: "flex", alignItems: "center", gap: 9,
      boxShadow: "var(--shadow-card)",
    }}>
      <span style={{ fontSize: 10, color: "var(--text-muted)", letterSpacing: 0.4, fontWeight: 500 }}>OpenStreetMap · CARTO</span>
      <span style={{ width: 1, height: 10, background: "var(--border-bright)" }} />
      <span style={{ fontSize: 10, color: "var(--accent)", fontWeight: 600, letterSpacing: 0.3 }}>StormSense overlay</span>
    </div>
  );
}

const LEGEND_ENTRIES = [
  { key: "low",     label: "0–20% Low"      },
  { key: "mod",     label: "20–50% Moderate"  },
  { key: "high",    label: "50–75% High"      },
  { key: "severe",  label: "75–90% Severe"    },
  { key: "extreme", label: "90%+ Extreme"   },
];

function Legend() {
  return (
    <div style={{
      position: "absolute", bottom: 14, left: 14, zIndex: 1000,
      background: "var(--bg-panel)", border: "1px solid var(--border-dim)",
      backdropFilter: "blur(8px)", borderRadius: 8, padding: "11px 14px",
      boxShadow: "var(--shadow-card)",
    }}>
      <div style={{ fontSize: 10, letterSpacing: 0.5, color: "var(--text-muted)", marginBottom: 8, fontWeight: 600 }}>
        Storm probability
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
        {LEGEND_ENTRIES.map((e) => (
          <div key={e.key} style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ width: 20, height: 8, borderRadius: 2, background: `var(--wx-${e.key})`, opacity: 0.9 }} />
            <span style={{ fontSize: 10.5, color: "var(--text-secondary)", fontFamily: "JetBrains Mono, monospace" }}>
              {e.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
