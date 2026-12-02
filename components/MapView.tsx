"use client";

import { useState } from "react";
import { MapContainer, TileLayer, Polygon, Polyline, Marker, Tooltip } from "react-leaflet";
import L from "leaflet";
import {
  PLOTS,
  ROAD,
  WATER,
  CORRIDOR,
  HARVEST_SEQUENCE,
  RISK_LABEL,
  type Plot,
} from "@/lib/mock-data";
import { toBn } from "@/lib/bangla";

const CENTER: [number, number] = [24.4250, 90.9830];

function fillFor(p: Plot, emergency: boolean): string {
  if (emergency) {
    return p.risk === "high" ? "#dc2626" : p.risk === "medium" ? "#f59e0b" : "#84cc16";
  }
  if (p.isGateway) return "#e8a317";
  switch (p.status) {
    case "harvested": return "#b98a4e"; // free corridor
    case "ready": return "#52913d";
    case "notready": return "#d7e2a6";
    case "fallow": return "#cbd5c0";
  }
}

function dagIcon(dag: number) {
  return L.divIcon({
    className: "dag-label",
    html: `<span>দাগ ${toBn(dag)}</span>`,
    iconSize: [0, 0],
  });
}
function seqIcon(order: number) {
  return L.divIcon({
    className: "seq-badge",
    html: `<span>${toBn(order)}</span>`,
    iconSize: [26, 26],
    iconAnchor: [13, 13],
  });
}

export default function MapView() {
  const [satellite, setSatellite] = useState(false);
  const [emergency, setEmergency] = useState(false);
  const seqByDag = new Map(HARVEST_SEQUENCE.map((s) => [s.dag, s.order]));

  return (
    <div className="relative overflow-hidden rounded-2xl border border-jomi-200">
      {/* control bar */}
      <div className="absolute right-3 top-3 z-[600] flex flex-col gap-2">
        <button
          onClick={() => setSatellite((v) => !v)}
          className="rounded-lg bg-white/95 px-3 py-1.5 text-sm font-medium text-jomi-800 shadow ring-1 ring-jomi-200"
        >
          {satellite ? "সাধারণ ম্যাপ" : "স্যাটেলাইট"}
        </button>
        <button
          onClick={() => setEmergency((v) => !v)}
          className={`rounded-lg px-3 py-1.5 text-sm font-medium shadow ring-1 ${
            emergency
              ? "bg-orange-600 text-white ring-orange-700"
              : "bg-white/95 text-jomi-800 ring-jomi-200"
          }`}
        >
          {emergency ? "জরুরি মোড চালু" : "জরুরি মোড"}
        </button>
      </div>

      {/* legend */}
      <div className="absolute bottom-3 left-3 z-[600] max-w-[220px] rounded-lg bg-white/95 p-3 text-xs shadow ring-1 ring-jomi-200">
        {emergency ? (
          <>
            <div className="mb-1 font-semibold text-jomi-800">বন্যা ঝুঁকি স্তর</div>
            <Legend color="#dc2626" label={RISK_LABEL.high} />
            <Legend color="#f59e0b" label={RISK_LABEL.medium} />
            <Legend color="#84cc16" label={RISK_LABEL.low} />
          </>
        ) : (
          <>
            <div className="mb-1 font-semibold text-jomi-800">জমির অবস্থা</div>
            <Legend color="#52913d" label="ফসল পেকেছে" />
            <Legend color="#b98a4e" label="কাটা হয়েছে (ফ্রি করিডোর)" />
            <Legend color="#d7e2a6" label="এখনো পাকেনি" />
            <Legend color="#cbd5c0" label="পতিত" />
            <Legend color="#e8a317" label="গেটওয়ে জমি" />
          </>
        )}
      </div>

      <MapContainer center={CENTER} zoom={16} scrollWheelZoom={false} style={{ height: 520, width: "100%" }}>
        {satellite ? (
          <TileLayer
            attribution="Tiles © Esri"
            url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
          />
        ) : (
          <TileLayer
            attribution="© OpenStreetMap"
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
        )}

        {/* water body */}
        <Polygon positions={WATER} pathOptions={{ color: "#2f78c4", weight: 1, fillColor: "#5aa0e0", fillOpacity: 0.55 }}>
          <Tooltip>হাওর / জলাশয়</Tooltip>
        </Polygon>

        {/* road */}
        <Polyline positions={ROAD} pathOptions={{ color: "#6b7280", weight: 6, opacity: 0.9 }} />

        {/* plots */}
        {PLOTS.map((p) => (
          <Polygon
            key={p.id}
            positions={p.polygon}
            pathOptions={{
              color: p.isTarget ? "#c2410c" : p.isGateway ? "#b7791f" : "#3e742e",
              weight: p.isTarget ? 3 : p.isGateway ? 3 : 1,
              dashArray: p.isTarget ? "6 4" : undefined,
              fillColor: fillFor(p, emergency),
              fillOpacity: satellite ? 0.55 : 0.7,
            }}
          >
            <Tooltip sticky>
              <div className="text-xs">
                <div className="font-semibold">দাগ {toBn(p.dag)}{p.isTarget ? " · লক্ষ্য জমি" : ""}{p.isGateway ? " · গেটওয়ে" : ""}</div>
                <div>মালিক: {p.owner}</div>
                <div>ফসল: {p.crop} — {p.statusLabel}</div>
                <div>আয়তন: {toBn(p.area)} শতাংশ</div>
                {emergency && <div>ঝুঁকি: {RISK_LABEL[p.risk]}</div>}
              </div>
            </Tooltip>
          </Polygon>
        ))}

        {/* corridor */}
        <Polyline positions={CORRIDOR} pathOptions={{ color: "#1d4ed8", weight: 4, dashArray: "2 8", opacity: 0.95 }}>
          <Tooltip>পূর্ব-আঁকা করিডোর (৩.৫ মি)</Tooltip>
        </Polyline>

        {/* dag labels */}
        {PLOTS.map((p) => (
          <Marker key={`d${p.id}`} position={p.center} icon={dagIcon(p.dag)} interactive={false} />
        ))}

        {/* sequence order badges */}
        {HARVEST_SEQUENCE.map((s) => {
          const plot = PLOTS.find((p) => p.dag === s.dag)!;
          const pos: [number, number] = [plot.center[0] + 0.00035, plot.center[1]];
          return <Marker key={`s${s.dag}`} position={pos} icon={seqIcon(s.order)} interactive={false} />;
        })}
      </MapContainer>
    </div>
  );
}

function Legend({ color, label }: { color: string; label: string }) {
  return (
    <div className="flex items-center gap-2 py-0.5">
      <span className="inline-block h-3 w-3 rounded-sm" style={{ background: color }} />
      <span className="text-jomi-700">{label}</span>
    </div>
  );
}
