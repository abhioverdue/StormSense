import type { Screen } from "../App";

interface Props {
  screen: Screen;
  setScreen: (s: Screen) => void;
  navItems: { id: Screen; label: string }[];
  isDark: boolean;
  toggleTheme: () => void;
}

export default function TopNav({ screen, setScreen, navItems, isDark, toggleTheme }: Props) {
  return (
    <nav style={{
      background: "var(--bg-panel)",
      borderBottom: "1px solid var(--border-dim)",
      padding: "0 16px",
      display: "flex",
      alignItems: "center",
      height: 46,
      flexShrink: 0,
      gap: 0,
    }}>
      {/* Logo */}
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginRight: 20, flexShrink: 0 }}>
        <div style={{
          width: 26, height: 26, borderRadius: 4,
          background: "var(--accent-dim)", border: "1px solid var(--accent-border)",
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
          </svg>
        </div>
        <div>
          <div style={{ fontFamily: "Manrope, sans-serif", fontWeight: 700, fontSize: 15, color: "var(--text-primary)", lineHeight: 1 }}>
            StormSense
          </div>
          <div style={{ fontSize: 9, color: "var(--accent)", letterSpacing: 1.2, lineHeight: 1.4 }}>AI NOWCASTING</div>
        </div>
      </div>

      {/* Nav items */}
      <div style={{ display: "flex", gap: 1, flex: 1, overflow: "hidden" }}>
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setScreen(item.id)}
            style={{
              background: screen === item.id ? "var(--accent-dim)" : "transparent",
              border: "none",
              borderBottom: screen === item.id ? "2px solid var(--accent)" : "2px solid transparent",
              color: screen === item.id ? "var(--accent)" : "var(--text-secondary)",
              fontFamily: "Manrope, sans-serif",
              fontWeight: screen === item.id ? 600 : 500,
              fontSize: 11,
              letterSpacing: 0.5,
              padding: "0 12px",
              height: 46,
              cursor: "pointer",
              transition: "color 0.15s, border-color 0.15s, background 0.15s",
              whiteSpace: "nowrap",
              flexShrink: 0,
            }}
          >
            {item.label.toUpperCase()}
          </button>
        ))}
      </div>

      {/* Right cluster */}
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginLeft: 12, flexShrink: 0 }}>
        {/* Live dot */}
        <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
          <div style={{
            width: 7, height: 7, borderRadius: "50%", background: "var(--wx-severe)",
            boxShadow: "0 0 0 2px color-mix(in srgb, var(--wx-severe) 30%, transparent)",
            animation: "blink 1.2s ease-in-out infinite",
          }} />
          <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 10, color: "var(--text-secondary)" }}>LIVE</span>
        </div>

        <div style={{ color: "var(--text-muted)", fontSize: 9, fontFamily: "JetBrains Mono, monospace" }}>
          25 Aug 2026 · 10:42 IST
        </div>

        <div style={{ width: 1, height: 18, background: "var(--border-dim)" }} />

        {/* Data OK */}
        <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
          <div style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--wx-low)" }} />
          <span style={{ fontSize: 10, color: "var(--text-secondary)" }}>Data OK</span>
        </div>

        {/* Alert count */}
        <div style={{
          background: "color-mix(in srgb, var(--wx-severe) 10%, transparent)", border: "1px solid color-mix(in srgb, var(--wx-severe) 28%, transparent)",
          borderRadius: 5, color: "var(--wx-severe)", fontSize: 10,
          padding: "3px 9px", fontFamily: "JetBrains Mono, monospace", letterSpacing: 0.3, fontWeight: 600,
        }}>
          3 ALERTS
        </div>

        {/* Theme toggle */}
        <button
          onClick={toggleTheme}
          title={isDark ? "Switch to light mode" : "Switch to dark mode"}
          style={{
            background: "var(--bg-card)", border: "1px solid var(--border-dim)",
            borderRadius: 3, width: 28, height: 28, cursor: "pointer",
            display: "flex", alignItems: "center", justifyContent: "center",
            color: "var(--text-secondary)", transition: "background 0.15s",
          }}
        >
          {isDark ? (
            /* sun */
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/>
              <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
              <line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/>
              <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
            </svg>
          ) : (
            /* moon */
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
            </svg>
          )}
        </button>

        {/* User avatar */}
        <div style={{
          width: 26, height: 26, borderRadius: "50%",
          background: "var(--accent-dim)", border: "1px solid var(--accent-border)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 10, color: "var(--accent)", fontWeight: 600, letterSpacing: 0.5,
        }}>
          OP
        </div>
      </div>
    </nav>
  );
}
