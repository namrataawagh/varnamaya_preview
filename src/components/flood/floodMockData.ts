import type { FloodStatistics } from "@/lib/floodExport";

export const DEFAULT_FLOOD_STATISTICS: FloodStatistics = {
  flooded_area_km2: 28,
  urban_km2: 5,
  agriculture_km2: 18,
  roads_km2: 3,
  forest_km2: 2,
  confidence: 0.91,
  alert: "HIGH",
};

export const FLOOD_CLASS_BREAKDOWN = [
  { label: "Urban", key: "urban_km2" as const, color: "bg-orange-400" },
  { label: "Agriculture", key: "agriculture_km2" as const, color: "bg-emerald-500" },
  { label: "Roads", key: "roads_km2" as const, color: "bg-gray-300" },
  { label: "Forest", key: "forest_km2" as const, color: "bg-lime-500" },
];
