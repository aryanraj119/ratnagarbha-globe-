"use client";

import { useCallback, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import SidebarNav from "@/components/ui/sidebar-nav";
import SmokeBackground from "@/components/ui/spooky-smoke-animation";

const SATELLITES = [
  { n: "Terra", m: "Earth Observing System flagship", a: 705, i: 98.2, c: "#00e5ff" },
  { n: "Aqua", m: "Water cycle, clouds, oceans", a: 705, i: 98.2, c: "#29b6f6" },
  { n: "Aura", m: "Atmospheric chemistry & ozone", a: 705, i: 98.2, c: "#ab47bc" },
  { n: "ICESat-2", m: "Ice sheet elevation measurements", a: 480, i: 92.0, c: "#e0e0e0" },
  { n: "Landsat 7", m: "Land surface imaging", a: 705, i: 98.2, c: "#66bb6a" },
  { n: "Landsat 8", m: "Land surface imaging", a: 705, i: 98.2, c: "#43a047" },
  { n: "Landsat 9", m: "Land surface imaging", a: 705, i: 98.2, c: "#2e7d32" },
  { n: "Suomi NPP", m: "Weather & climate monitoring", a: 834, i: 98.7, c: "#ffca28" },
  { n: "GRACE-FO", m: "Gravity & water storage", a: 490, i: 89.0, c: "#ef5350" },
  { n: "GPM Core", m: "Precipitation measurement", a: 407, i: 65.0, c: "#42a5f5" },
  { n: "SMAP", m: "Soil moisture mapping", a: 685, i: 98.1, c: "#8d6e63" },
  { n: "DSCOVR", m: "Solar wind & Earth imagery at L1", a: 1500000, i: 0, c: "#ffee58" },
  { n: "Sentinel-6 MF", m: "Sea level altimetry", a: 1336, i: 66.0, c: "#26c6da" },
  { n: "PACE", m: "Ocean color & aerosols", a: 676, i: 98.1, c: "#7e57c2" },
  { n: "TROPICS", m: "Tropical cyclone monitoring", a: 550, i: 32.0, c: "#ff7043" },
  { n: "CALIPSO", m: "Cloud & aerosol lidar", a: 705, i: 98.2, c: "#b0bec5" },
  { n: "CloudSat", m: "Cloud profiling radar", a: 705, i: 98.2, c: "#90a4ae" },
  { n: "OCO-2", m: "Atmospheric CO\u2082", a: 705, i: 98.2, c: "#a5d6a7" },
  { n: "GCOM-W1", m: "Water cycle (JAXA)", a: 700, i: 98.2, c: "#80cbc4" },
  { n: "EO-1", m: "Advanced land imaging", a: 705, i: 98.2, c: "#bcaaa4" },
  { n: "ACRIMSAT", m: "Total solar irradiance", a: 705, i: 98.2, c: "#fff176" },
  { n: "ICESat", m: "Ice sheet elevation", a: 590, i: 94.0, c: "#e0e0e0" },
  { n: "ADEOS-II", m: "Water cycle (JAXA)", a: 803, i: 98.7, c: "#ce93d8" },
  { n: "PARASOL", m: "Polarization & aerosols", a: 705, i: 98.2, c: "#f48fb1" },
  { n: "ISS (COSMIC-2)", m: "GPS radio occultation", a: 408, i: 51.6, c: "#ffffff" },
];

export default function Home() {
  const [mode, setMode] = useState<"vital" | "satellites">("vital");
  const [selected, setSelected] = useState<string | null>("Air Temperature");
  const [hoveredSat, setHoveredSat] = useState<number | null>(null);
  const [selectedSat, setSelectedSat] = useState<number | null>(null);

  const handleSelect = useCallback(
    (item: { label: string } | null) => {
      setSelected(item?.label || null);
      if (item?.label === "Satellites Now") {
        setMode("satellites");
      }
    },
    []
  );

  const handleSatClick = useCallback((idx: number) => {
    setSelectedSat(idx);
    const iframe = document.querySelector("iframe[title='Earth Globe']") as HTMLIFrameElement;
    if (iframe?.contentWindow) {
      iframe.contentWindow.postMessage({ type: "focusSat", index: idx }, "*");
    }
  }, []);

  const handleTextureChange = useCallback((texture: string) => {
    const iframe = document.querySelector("iframe[title='Earth Globe']") as HTMLIFrameElement;
    if (iframe?.contentWindow) {
      iframe.contentWindow.postMessage({ type: "changeTexture", texture }, "*");
    }
  }, []);

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-black">
      {/* Smoke background layer */}
      <div className="absolute inset-0 -z-10">
        <SmokeBackground />
      </div>

      {/* Globe */}
      <iframe
        src="/globe.html"
        className="absolute inset-0 w-full h-full border-0 z-0"
        title="Earth Globe"
      />

      {/* Left sidebar — vital signs */}
      <AnimatePresence>
        {mode === "vital" && (
          <motion.div
            key="sidebar"
            initial={{ x: -260 }}
            animate={{ x: 0 }}
            exit={{ x: -260 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
          >
            <SidebarNav onSelect={handleSelect} onTextureChange={handleTextureChange} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Right panel — satellites */}
      <AnimatePresence>
        {mode === "satellites" && (
          <motion.aside
            key="satpanel"
            initial={{ x: 230 }}
            animate={{ x: 0 }}
            exit={{ x: 230 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="fixed top-0 right-0 w-[220px] h-screen z-50 flex flex-col"
            style={{
              background: "rgba(0,0,0,0.97)",
              borderLeft: "1px solid #1a1a1a",
              boxShadow: "-6px 0 30px rgba(0,0,0,0.9)",
            }}
          >
            <div className="px-3 pt-5 pb-2">
              <h2 className="text-[11px] font-bold tracking-[2px] uppercase text-[#555]">
                Active Satellites
              </h2>
            </div>
            <div
              className="flex-1 overflow-y-auto py-1"
              style={{ borderTop: "1px solid #111" }}
            >
              {SATELLITES.map((s, idx) => (
                <motion.div
                  key={s.n}
                  className="flex items-center gap-2 px-3 py-[5px] cursor-pointer transition-colors"
                  style={{
                    borderRight:
                      hoveredSat === idx || selectedSat === idx
                        ? `3px solid ${s.c}`
                        : "3px solid transparent",
                    color: hoveredSat === idx || selectedSat === idx ? s.c : "#666",
                    background:
                      hoveredSat === idx || selectedSat === idx
                        ? "rgba(255,255,255,0.03)"
                        : "transparent",
                  }}
                  onMouseEnter={() => setHoveredSat(idx)}
                  onMouseLeave={() => setHoveredSat(null)}
                  onClick={() => handleSatClick(idx)}
                  whileHover={{ x: -4 }}
                  transition={{ duration: 0.15 }}
                >
                  <span
                    className="w-[5px] h-[5px] rounded-full shrink-0"
                    style={{ background: s.c }}
                  />
                  <span className="text-[10.5px] font-medium select-none">
                    {s.n}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* Satellite info card on hover */}
            <AnimatePresence>
              {hoveredSat !== null && (
                <motion.div
                  key="satinfo"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.2 }}
                  className="px-3 py-3"
                  style={{
                    background: "#050505",
                    borderTop: "1px solid #111",
                  }}
                >
                  <div
                    className="text-[12px] font-bold mb-1"
                    style={{ color: SATELLITES[hoveredSat].c }}
                  >
                    {SATELLITES[hoveredSat].n}
                  </div>
                  <div className="text-[9px] text-[#555] mb-1">
                    {SATELLITES[hoveredSat].m}
                  </div>
                  <div className="text-[8px] text-[#444]">
                    Alt: {SATELLITES[hoveredSat].a.toLocaleString()} km | Inc:{" "}
                    {SATELLITES[hoveredSat].i}°
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Mode bar */}
      <div className="fixed top-3 right-[240px] z-50 flex gap-1">
        <button
          onClick={() => setMode("vital")}
          className="px-3 py-1.5 rounded text-[10px] font-semibold border transition-colors"
          style={{
            borderColor: mode === "vital" ? "#4daaff" : "#222",
            background: mode === "vital" ? "rgba(77,170,255,0.08)" : "rgba(0,0,0,0.9)",
            color: mode === "vital" ? "#4daaff" : "#555",
          }}
        >
          Vital Signs
        </button>
        <button
          onClick={() => setMode("satellites")}
          className="px-3 py-1.5 rounded text-[10px] font-semibold border transition-colors"
          style={{
            borderColor: mode === "satellites" ? "#4daaff" : "#222",
            background: mode === "satellites" ? "rgba(77,170,255,0.08)" : "rgba(0,0,0,0.9)",
            color: mode === "satellites" ? "#4daaff" : "#555",
          }}
        >
          Satellites
        </button>
      </div>

      {/* Legend */}
      <AnimatePresence>
        {selected && selected !== "Satellites Now" && mode === "vital" && (
          <motion.div
            key="legend"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 text-center pointer-events-none"
          >
            <div className="text-[9px] text-[#555] tracking-[1.5px] uppercase mb-1">
              {selected}
            </div>
            <div
              className="w-[260px] h-[10px] rounded-sm border border-[#222]"
              style={{
                background:
                  "linear-gradient(to right, #1a237e, #1565c0, #42a5f5, #81d4fa, #fff9c4, #ffcc02, #ff6d00, #d50000)",
              }}
            />
            <div className="flex justify-between w-[260px] mt-0.5">
              <span className="text-[8px] text-[#444]">0.7</span>
              <span className="text-[8px] text-[#444]">1.3</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
