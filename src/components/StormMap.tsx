import { useEffect, useRef, useCallback } from "react";
import L from "leaflet";
import "leaflet.heat";

export interface StormCell {
  id: string;
  lat: number;
  lng: number;
  probability: number;
  lightningProb: number;
  direction: string;
  speed: number;
  eta: number;
  intensity: "low" | "moderate" | "severe" | "extreme";
}

interface Props {
  activeLayer: string;
  timeOffset: number;
  onCellClick: (cell: StormCell) => void;
  selectedCell: string | null;
  isDark: boolean;
}

export const STORM_CELLS: StormCell[] = [
  // Extreme
  { id: "S-115", lat: 11.9,  lng: 79.9,  probability: 91, lightningProb: 84, direction: "N",  speed: 35, eta: 28,  intensity: "extreme" },
  // Severe
  { id: "S-104", lat: 12.52, lng: 79.8,  probability: 87, lightningProb: 72, direction: "NE", speed: 32, eta: 42,  intensity: "severe" },
  { id: "S-107", lat: 12.1,  lng: 79.4,  probability: 74, lightningProb: 61, direction: "NE", speed: 28, eta: 68,  intensity: "severe" },
  // Moderate
  { id: "S-112", lat: 12.78, lng: 79.2,  probability: 58, lightningProb: 44, direction: "E",  speed: 22, eta: 95,  intensity: "moderate" },
  { id: "S-118", lat: 13.1,  lng: 79.6,  probability: 51, lightningProb: 36, direction: "SE", speed: 18, eta: 120, intensity: "moderate" },
  // Low
  { id: "S-121", lat: 12.4,  lng: 80.1,  probability: 32, lightningProb: 19, direction: "NW", speed: 14, eta: 155, intensity: "low" },
  { id: "S-123", lat: 13.4,  lng: 79.1,  probability: 22, lightningProb: 12, direction: "E",  speed: 16, eta: 185, intensity: "low" },
];

// Heatmap points covering the full spectrum: low → moderate → high → severe → extreme
// Spread wider so the full colour ramp is visible on the map for demo purposes
const BASE_LOW: [number, number, number][] = [
  // wide-area background low signals
  [14.0, 80.0, 0.12], [13.9, 79.5, 0.10], [13.8, 79.8, 0.14], [13.7, 80.1, 0.11],
  [14.1, 79.2, 0.09], [13.6, 79.3, 0.13], [13.5, 80.2, 0.10], [14.2, 79.7, 0.08],
  [11.6, 79.5, 0.12], [11.5, 79.8, 0.10], [11.7, 80.1, 0.09], [11.4, 79.2, 0.11],
  [12.0, 78.8, 0.12], [11.8, 78.6, 0.10], [12.2, 78.5, 0.09],
  [13.2, 78.9, 0.11], [13.5, 78.7, 0.09],
];

const BASE_MOD: [number, number, number][] = [
  // Ranipet / Vellore corridor
  [12.93, 79.32, 0.38], [12.88, 79.26, 0.35], [12.99, 79.38, 0.33],
  [12.85, 79.19, 0.30], [13.0,  79.14, 0.28],
  // Kanchipuram belt
  [12.83, 79.7,  0.45], [12.78, 79.63, 0.42], [12.88, 79.77, 0.40],
  [12.73, 79.56, 0.36], [12.95, 79.82, 0.32],
  // S-121 low cell zone
  [12.4,  80.1,  0.30], [12.35, 80.05, 0.27], [12.45, 80.15, 0.25],
  // S-123 zone
  [13.4,  79.1,  0.22], [13.35, 79.05, 0.20], [13.45, 79.15, 0.18],
  // S-118 zone
  [13.1,  79.6,  0.48], [13.05, 79.55, 0.44], [13.15, 79.65, 0.42],
];

const HEATMAP_ZONES: Record<number, [number, number, number][]> = {
  0: [
    ...BASE_LOW, ...BASE_MOD,
    // S-104 severe zone — Chengalpattu
    [12.52, 79.8,  1.0], [12.48, 79.74, 0.95], [12.57, 79.86, 0.91],
    [12.43, 79.68, 0.86], [12.62, 79.93, 0.80], [12.38, 79.57, 0.72],
    [12.60, 80.02, 0.64],
    // S-107 severe zone
    [12.1,  79.4,  0.78], [12.05, 79.33, 0.72], [12.15, 79.46, 0.68],
    [12.0,  79.26, 0.62], [12.22, 79.52, 0.57],
    // S-115 extreme zone — Villupuram
    [11.9,  79.9,  1.0], [11.85, 79.83, 0.95], [11.95, 79.97, 0.91],
    [11.80, 79.76, 0.85], [12.0,  80.04, 0.78],
    // Tiruvallur high
    [13.15, 79.9,  0.82], [13.1,  79.83, 0.77], [13.2,  79.97, 0.73],
    [13.05, 79.76, 0.68], [13.25, 80.03, 0.62],
    // Chennai fringe moderate
    [13.08, 80.27, 0.52], [13.05, 80.21, 0.47], [13.12, 80.32, 0.44],
  ],
  30: [
    ...BASE_LOW, ...BASE_MOD,
    [12.60, 80.02, 1.0], [12.55, 79.93, 0.95], [12.66, 80.08, 0.90],
    [12.50, 79.87, 0.87], [12.72, 80.13, 0.81],
    [13.2,  80.0,  0.84], [13.15, 79.94, 0.79], [13.25, 80.06, 0.74],
    [13.08, 80.27, 0.68], [13.05, 80.21, 0.63], [13.12, 80.33, 0.58],
    [12.0,  80.02, 0.87], [11.95, 79.96, 0.82],
    [12.92, 79.76, 0.69], [13.01, 79.82, 0.64],
    [13.45, 79.15, 0.36], [13.4,  79.09, 0.30],
  ],
  60: [
    ...BASE_LOW, ...BASE_MOD,
    [12.70, 80.12, 1.0], [12.65, 80.06, 0.95], [12.76, 80.18, 0.90],
    [13.15, 80.22, 0.89], [13.1,  80.16, 0.84], [13.21, 80.28, 0.79],
    [13.08, 80.27, 0.87], [13.05, 80.21, 0.81], [13.13, 80.33, 0.77],
    [12.1,  80.12, 0.83], [12.05, 80.06, 0.78],
    [13.5,  79.22, 0.38], [13.45, 79.16, 0.33],
  ],
  120: [
    ...BASE_LOW, ...BASE_MOD,
    [12.85, 80.22, 0.88], [12.80, 80.16, 0.84],
    [13.20, 80.32, 0.86], [13.15, 80.26, 0.81],
    [13.08, 80.37, 0.84], [13.05, 80.31, 0.79],
    [12.20, 80.22, 0.68], [12.15, 80.16, 0.63],
    [13.6,  79.32, 0.36],
  ],
  180: [
    ...BASE_LOW, ...BASE_MOD,
    [13.0,  80.32, 0.68], [12.95, 80.26, 0.63],
    [13.25, 80.42, 0.70], [13.20, 80.36, 0.64],
    [13.10, 80.42, 0.66], [13.05, 80.36, 0.59],
    [12.30, 80.32, 0.48],
    [13.70, 79.42, 0.28],
  ],
};

const DIR_ARROWS: Record<string, string> = {
  N: "↑", NE: "↗", E: "→", SE: "↘", S: "↓", SW: "↙", W: "←", NW: "↖",
};

const INTENSITY_COLOR: Record<string, string> = {
  low:      "var(--wx-low)",
  moderate: "var(--wx-high)",
  severe:   "var(--wx-severe)",
  extreme:  "var(--wx-extreme)",
};

export { INTENSITY_COLOR };

export default function StormMap({ activeLayer, timeOffset, onCellClick, selectedCell, isDark }: Props) {
  const mapRef = useRef<L.Map | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const heatLayerRef = useRef<L.HeatLayer | null>(null);
  const markersRef = useRef<L.LayerGroup | null>(null);
  const districtLayerRef = useRef<L.LayerGroup | null>(null);
  const tileLayerRef = useRef<L.TileLayer | null>(null);
  const isDarkRef = useRef(isDark);
  isDarkRef.current = isDark;

  const renderHeatmap = useCallback((map: L.Map, offset: number, layer: string) => {
    if (heatLayerRef.current) {
      map.removeLayer(heatLayerRef.current);
      heatLayerRef.current = null;
    }
    if (layer !== "storm" && layer !== "lightning" && layer !== "radar") return;

    const key = Object.keys(HEATMAP_ZONES).map(Number).reduce((prev, curr) =>
      Math.abs(curr - offset) < Math.abs(prev - offset) ? curr : prev
    );
    const data = HEATMAP_ZONES[key];

    let gradient: Record<string, string>;
    if (layer === "lightning") {
      gradient = { 0.0: "#0a0e2e", 0.25: "#2f2f9e", 0.45: "#c9a227", 0.65: "#e0722f", 0.85: "#c23b3b", 1.0: "#f5f0e6" };
    } else if (layer === "radar") {
      gradient = { 0.0: "#0f3d2e", 0.2: "#2c8a5e", 0.38: "#8fb93f", 0.52: "#d4b23c", 0.66: "#e0822f", 0.80: "#c23b3b", 0.93: "#9c3fa8", 1.0: "#f5f0e6" };
    } else {
      // meteorological storm probability ramp, softened for a more refined palette
      gradient = {
        0.0:  "#0f3324",
        0.08: "#1a4d34",
        0.18: "#2c7a4c",
        0.30: "#4f9d5c",
        0.44: "#c9a227",
        0.58: "#d17a2f",
        0.72: "#c23b3b",
        0.86: "#a12c2c",
        1.0:  "#6d3fa8",
      };
    }

    const heat = (L as any).heatLayer(data, {
      radius: 62,
      blur:   48,
      maxZoom: 10,
      max:    1.0,
      gradient,
      minOpacity: 0.5,
    });

    heat.addTo(map);
    heatLayerRef.current = heat;
  }, []);

  const renderMarkers = useCallback((
    map: L.Map,
    selectedId: string | null,
    onCellClickFn: (c: StormCell) => void,
    dark: boolean,
  ) => {
    if (markersRef.current) map.removeLayer(markersRef.current);
    const group = L.layerGroup();
    void dark; // theming now flows entirely through CSS custom properties

    STORM_CELLS.forEach((cell) => {
      const color = INTENSITY_COLOR[cell.intensity];
      const isSelected = cell.id === selectedId;

      const icon = L.divIcon({
        className: "",
        html: `
          <div style="position:relative;width:48px;height:48px;transform:translate(-24px,-24px)">
            <div style="position:absolute;inset:0;border-radius:50%;border:2px solid ${color};opacity:${isSelected ? 1 : 0.6};
              box-shadow:0 0 8px color-mix(in srgb, ${color} 55%, transparent);animation:pulse-wx 2.2s ease-out infinite;"></div>
            <div style="position:absolute;inset:10px;border-radius:50%;background:color-mix(in srgb, ${color} 16%, transparent);border:1.5px solid color-mix(in srgb, ${color} 65%, transparent);
              display:flex;align-items:center;justify-content:center;">
              <span style="font-size:7px;font-family:'JetBrains Mono',monospace;color:${color};font-weight:600;letter-spacing:-0.5px">${cell.id.replace("S-","")}</span>
            </div>
            <div style="position:absolute;top:-16px;left:50%;transform:translateX(-50%);
              background:var(--popup-bg);
              border:1px solid color-mix(in srgb, ${color} 40%, transparent);border-radius:4px;
              padding:1px 5px;white-space:nowrap;font-size:8px;font-family:'JetBrains Mono',monospace;
              color:${color};backdrop-filter:blur(4px)">
              ${cell.id} · ${cell.probability}%
            </div>
          </div>`,
        iconSize: [0, 0],
      });

      const popupHtml = `
        <div style="background:var(--popup-bg);border-radius:8px;padding:13px 15px;min-width:190px;
          font-family:Inter,sans-serif;border:1px solid color-mix(in srgb, ${color} 35%, transparent)">
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:8px;
            border-bottom:1px solid var(--border-dim);padding-bottom:8px">
            <span style="font-family:Manrope,sans-serif;font-size:15px;font-weight:700;color:var(--popup-text)">
              Cell ${cell.id}
            </span>
            <span style="font-size:8px;padding:2px 6px;border-radius:4px;background:color-mix(in srgb, ${color} 16%, transparent);
              border:1px solid color-mix(in srgb, ${color} 40%, transparent);color:${color};font-family:'JetBrains Mono',monospace;text-transform:uppercase;font-weight:600">
              ${cell.intensity}
            </span>
          </div>
          <div style="display:grid;grid-template-columns:auto 1fr;gap:4px 12px;font-size:10px">
            <div style="color:var(--popup-label)">Storm prob.</div>
            <div style="color:var(--popup-text);font-family:'JetBrains Mono',monospace;font-weight:500">${cell.probability}%</div>
            <div style="color:var(--popup-label)">Lightning</div>
            <div style="color:var(--popup-text);font-family:'JetBrains Mono',monospace;font-weight:500">${cell.lightningProb}%</div>
            <div style="color:var(--popup-label)">Movement</div>
            <div style="color:var(--popup-text);font-family:'JetBrains Mono',monospace">${DIR_ARROWS[cell.direction]} ${cell.direction} ${cell.speed} km/h</div>
            <div style="color:var(--popup-label)">ETA</div>
            <div style="color:${color};font-family:'JetBrains Mono',monospace;font-weight:600">${cell.eta} min</div>
          </div>
          <button onclick="window._onCellClick('${cell.id}')"
            style="margin-top:10px;width:100%;background:color-mix(in srgb, ${color} 12%, transparent);border:1px solid color-mix(in srgb, ${color} 40%, transparent);border-radius:6px;
              color:${color};font-size:10.5px;font-weight:500;font-family:Inter,sans-serif;padding:6px;cursor:pointer">
            Analyze cell →
          </button>
        </div>`;

      const marker = L.marker([cell.lat, cell.lng], { icon });
      marker.bindPopup(popupHtml, { className: "storm-popup", maxWidth: 230 });
      marker.on("click", () => onCellClickFn(cell));
      group.addLayer(marker);

      // Movement direction indicator
      const arrowAngle: Record<string, number> = {
        N: 270, NE: 315, E: 0, SE: 45, S: 90, SW: 135, W: 180, NW: 225,
      };
      const angle = arrowAngle[cell.direction] ?? 0;
      const dlat = cell.lat + (cell.direction.includes("N") ? 0.18 : cell.direction.includes("S") ? -0.18 : 0);
      const dlng = cell.lng + (cell.direction.includes("E") ? 0.22 : cell.direction.includes("W") ? -0.22 : 0);
      L.marker([dlat, dlng], {
        icon: L.divIcon({
          className: "",
          html: `<div style="transform:rotate(${angle}deg);font-size:12px;color:${color}bb">→</div>`,
          iconSize: [16, 12],
          iconAnchor: [8, 6],
        }),
      }).addTo(group);
    });

    group.addTo(map);
    markersRef.current = group;
  }, []);

  const addDistrictLabels = useCallback((map: L.Map) => {
    if (districtLayerRef.current) return;
    const group = L.layerGroup();
    const districts = [
      { name: "Chennai",      lat: 13.08, lng: 80.27 },
      { name: "Tiruvallur",   lat: 13.15, lng: 79.9  },
      { name: "Kanchipuram",  lat: 12.83, lng: 79.7  },
      { name: "Chengalpattu", lat: 12.52, lng: 79.8  },
      { name: "Ranipet",      lat: 12.93, lng: 79.32 },
      { name: "Vellore",      lat: 12.92, lng: 79.13 },
      { name: "Villupuram",   lat: 11.94, lng: 79.49 },
    ];
    districts.forEach((d) => {
      L.marker([d.lat, d.lng], {
        icon: L.divIcon({
          className: "",
          html: `<div style="font-family:Inter,sans-serif;font-weight:500;font-size:10px;color:var(--text-secondary);white-space:nowrap;
            letter-spacing:0.4px;background:color-mix(in srgb, var(--bg-panel) 78%, transparent);padding:1px 6px;border-radius:4px;backdrop-filter:blur(3px)">${d.name}</div>`,
          iconAnchor: [0, 0],
        }),
      }).addTo(group);
    });
    group.addTo(map);
    districtLayerRef.current = group;
  }, []);

  // Initial map setup
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = L.map(containerRef.current, {
      center: [12.7, 79.85],
      zoom: 9,
      zoomControl: true,
      attributionControl: true,
    });

    const tile = L.tileLayer(
      isDarkRef.current
        ? "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        : "https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png",
      {
        attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors © <a href="https://carto.com/attributions">CARTO</a>',
        subdomains: "abcd",
        maxZoom: 19,
      }
    ).addTo(map);

    tileLayerRef.current = tile;

    (window as any)._onCellClick = (id: string) => {
      const cell = STORM_CELLS.find((c) => c.id === id);
      if (cell) onCellClick(cell);
    };

    mapRef.current = map;
    addDistrictLabels(map);
    renderHeatmap(map, 0, "storm");
    renderMarkers(map, null, onCellClick, isDarkRef.current);

    return () => {
      map.remove();
      mapRef.current = null;
      tileLayerRef.current = null;
      heatLayerRef.current = null;
      markersRef.current = null;
      districtLayerRef.current = null;
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Swap tile layer when theme changes
  useEffect(() => {
    if (!mapRef.current || !tileLayerRef.current) return;
    mapRef.current.removeLayer(tileLayerRef.current);
    const tile = L.tileLayer(
      isDark
        ? "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        : "https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png",
      {
        attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors © <a href="https://carto.com/attributions">CARTO</a>',
        subdomains: "abcd",
        maxZoom: 19,
      }
    );
    tile.addTo(mapRef.current);
    tile.bringToBack();
    tileLayerRef.current = tile;
    // Re-render markers so popup bg matches theme
    renderMarkers(mapRef.current, selectedCell, onCellClick, isDark);
  }, [isDark]); // eslint-disable-line react-hooks/exhaustive-deps

  // Update heatmap on layer / time change
  useEffect(() => {
    if (!mapRef.current) return;
    renderHeatmap(mapRef.current, timeOffset, activeLayer);
  }, [activeLayer, timeOffset, renderHeatmap]);

  // Update markers on selection / time change
  useEffect(() => {
    if (!mapRef.current) return;
    renderMarkers(mapRef.current, selectedCell, onCellClick, isDark);
  }, [selectedCell, timeOffset, onCellClick, renderMarkers, isDark]);

  return <div ref={containerRef} style={{ width: "100%", height: "100%" }} />;
}
