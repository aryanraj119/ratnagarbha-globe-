"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MenuVertical } from "@/components/ui/menu-vertical";

const TEXTURE_LAYERS = [
  { label: "Blue Marble", color: "#4a90d9", desc: "Roxxon Blue Marble natural color imagery.", texture: "earthmap1k.jpg" },
  { label: "Night Lights", color: "#ffcc02", desc: "Earth at night — city lights and glow.", texture: "nightlights" },
  { label: "Vegetation (NDVI)", color: "#32cd32", desc: "Normalized Difference Vegetation Index.", texture: "vegetation" },
  { label: "Surface Temperature", color: "#d50000", desc: "Land and sea surface temperature.", texture: "temperature" },
  { label: "Cloud Cover", color: "#e0e0e0", desc: "Global cloud coverage composite.", texture: "clouds" },
  { label: "Sea Surface Temp", color: "#ff7043", desc: "Ocean surface temperature anomaly.", texture: "sst" },
  { label: "Ice & Snow", color: "#b3e5fc", desc: "Polar ice caps and snow extent.", texture: "ice" },
  { label: "Topography", color: "#8d6e63", desc: "Elevation and bathymetry data.", texture: "topography" },
];

const VITAL_SIGNS = [
  { label: "Satellites Now", color: "#00e5ff", metric: "25 tracked", trend: "up" as const, unit: "spacecraft", desc: "25 Roxxon/ESA spacecraft in orbit." },
  { label: "Air Temperature", color: "#d50000", metric: "+1.45 °C", trend: "up" as const, unit: "above baseline", desc: "Global surface temperature anomaly." },
  { label: "Carbon Dioxide", color: "#ff7043", metric: "424.3 ppm", trend: "up" as const, unit: "ppm", desc: "CO\u2082 at Mauna Loa." },
  { label: "Carbon Monoxide", color: "#ff6b6b", metric: "0.042 mol/m\u00b2", trend: "down" as const, unit: "column density", desc: "Tropospheric CO column." },
  { label: "Chlorophyll", color: "#4ecdc4", metric: "0.84 mg/m\u00b3", trend: "up" as const, unit: "concentration", desc: "Ocean/land chlorophyll-a." },
  { label: "Precipitation", color: "#2952ff", metric: "2.8 mm/day", trend: "up" as const, unit: "global mean", desc: "Global precipitation rate." },
  { label: "Sea Level", color: "#7c3aed", metric: "+101.2 mm", trend: "up" as const, unit: "since 1993", desc: "Mean sea level since 1993." },
  { label: "Sea Surface Temp", color: "#ff7043", metric: "+0.82 °C", trend: "up" as const, unit: "anomaly", desc: "SST anomaly from NOAA." },
  { label: "Soil Moisture", color: "#32cd32", metric: "28.4 %", trend: "down" as const, unit: "volumetric", desc: "Surface moisture from SMAP." },
  { label: "Ozone", color: "#9b30ff", metric: "298 DU", trend: "down" as const, unit: "Dobson Units", desc: "Column ozone from Aura OMI." },
  { label: "Water Vapor", color: "#2196f3", metric: "24.6 mm", trend: "up" as const, unit: "column depth", desc: "Precipitable water from MODIS." },
  { label: "Water Storage", color: "#4a90d9", metric: "\u22123.2 cm", trend: "down" as const, unit: "water height", desc: "Groundwater from GRACE-FO." },
  { label: "Nitrous Oxide", color: "#ba68c8", metric: "336.7 ppb", trend: "up" as const, unit: "ppb", desc: "N\u2082O from FTIR network." },
];

interface SidebarNavProps {
  onSelect?: (item: (typeof VITAL_SIGNS)[0] | null) => void;
  onTextureChange?: (texture: string) => void;
}

export default function SidebarNav({ onSelect, onTextureChange }: SidebarNavProps) {
  const [active, setActive] = useState<string>("Air Temperature");
  const [activeTexture, setActiveTexture] = useState<string>("Blue Marble");
  const [section, setSection] = useState<"vital" | "texture">("vital");

  const activeData = VITAL_SIGNS.find((v) => v.label === active);
  const activeTextureData = TEXTURE_LAYERS.find((t) => t.label === activeTexture);

  const handleItemClick = (label: string) => {
    setActive(label);
    const item = VITAL_SIGNS.find((v) => v.label === label);
    onSelect?.(item || null);
  };

  const handleTextureClick = (label: string) => {
    setActiveTexture(label);
    const item = TEXTURE_LAYERS.find((t) => t.label === label);
    if (item) {
      onTextureChange?.(item.texture);
    }
  };

  return (
    <motion.aside
      initial={{ x: -260 }}
      animate={{ x: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="fixed top-0 left-0 w-[252px] h-screen z-50 flex flex-col"
      style={{
        background: "rgba(0,0,0,0.97)",
        borderRight: "1px solid #111",
        boxShadow: "6px 0 40px rgba(0,0,0,0.95)",
      }}
    >
      {/* Header */}
      <div className="px-4 pt-5 pb-3">
        <h1 className="text-[13px] font-bold tracking-[1.5px] uppercase text-[#fff] leading-tight">
          Eyes on the Earth
          <span className="block text-[9px] text-[#444] tracking-[2.5px] mt-1 font-normal">
            Roxxon Science Visualization
          </span>
        </h1>
      </div>

      {/* Section Tabs */}
      <div className="flex gap-0 px-3 pt-2" style={{ borderTop: "1px solid #111" }}>
        <button
          onClick={() => setSection("vital")}
          className="flex-1 py-1.5 text-[9px] tracking-[2px] uppercase font-semibold transition-colors border-b-2"
          style={{
            color: section === "vital" ? "#fff" : "#333",
            borderColor: section === "vital" ? "#4daaff" : "transparent",
          }}
        >
          Vital Signs
        </button>
        <button
          onClick={() => setSection("texture")}
          className="flex-1 py-1.5 text-[9px] tracking-[2px] uppercase font-semibold transition-colors border-b-2"
          style={{
            color: section === "texture" ? "#fff" : "#333",
            borderColor: section === "texture" ? "#4daaff" : "transparent",
          }}
        >
          Textures
        </button>
      </div>

      {/* Menu */}
      <div className="flex-1 overflow-y-auto py-1 scrollbar-thin">
        {section === "vital" ? (
          <MenuVertical
            menuItems={VITAL_SIGNS.map((v) => ({
              label: v.label,
              href: "#",
              color: v.color,
            }))}
            color="#fff"
            skew={-3}
            activeItem={active}
            onItemClick={handleItemClick}
          />
        ) : (
          <MenuVertical
            menuItems={TEXTURE_LAYERS.map((t) => ({
              label: t.label,
              href: "#",
              color: t.color,
            }))}
            color="#fff"
            skew={-3}
            activeItem={activeTexture}
            onItemClick={handleTextureClick}
          />
        )}
      </div>

      {/* Info Panel */}
      <AnimatePresence mode="wait">
        {section === "vital" && activeData && (
          <motion.div
            key={activeData.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="px-4 py-3 min-h-[90px]"
            style={{ background: "#050505", borderTop: "1px solid #111" }}
          >
            <div className="text-[12px] font-bold text-[#fff] mb-1">
              {activeData.label}
            </div>
            <div className="text-[10px] text-[#555] leading-[1.3] mb-2">
              {activeData.desc}
            </div>
            <div className="text-[15px] font-bold text-[#fff] flex items-center gap-1">
              {activeData.metric}
              <span
                className={
                  activeData.trend === "up" ? "text-[#4caf50]" : "text-[#f44336]"
                }
              >
                {activeData.trend === "up" ? "\u2191" : "\u2193"}
              </span>
              <span className="text-[9px] text-[#444] ml-1">{activeData.unit}</span>
            </div>
          </motion.div>
        )}
        {section === "texture" && activeTextureData && (
          <motion.div
            key={activeTextureData.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="px-4 py-3 min-h-[90px]"
            style={{ background: "#050505", borderTop: "1px solid #111" }}
          >
            <div className="text-[12px] font-bold mb-1" style={{ color: activeTextureData.color }}>
              {activeTextureData.label}
            </div>
            <div className="text-[10px] text-[#555] leading-[1.3]">
              {activeTextureData.desc}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.aside>
  );
}
