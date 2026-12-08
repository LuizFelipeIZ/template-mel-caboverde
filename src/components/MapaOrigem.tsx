"use client";

import { MapContainer, TileLayer, CircleMarker, Tooltip } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { APIARIOS, FLORACOES } from "../content";

const corDe = (id: string) => FLORACOES.find((f) => f.id === id)?.mapa ?? "#E3A12F";
const nomeDe = (id: string) => FLORACOES.find((f) => f.id === id)?.nome ?? id;

export default function MapaOrigem({ ativo }: { ativo: string | null }) {
  const centro: [number, number] = [-21.4722, -46.3786];

  return (
    <div className="relative z-10 h-[380px] w-full overflow-hidden rounded-[8px] border border-mel/25 md:h-[520px]">
      <style jsx global>{`
        /* Tiles claros do OSM invertidos para um tom escuro, com leve viés verde */
        .leaflet-tile-pane {
          filter: invert(100%) hue-rotate(180deg) brightness(78%) contrast(105%) sepia(25%) hue-rotate(40deg) saturate(80%);
        }
        .leaflet-container {
          background-color: #12221a !important;
          font-family: inherit !important;
        }
        .leaflet-tooltip.tooltip-apiario {
          background: #12221a !important;
          border: 1px solid rgba(227, 161, 47, 0.35) !important;
          color: #fbf8f1 !important;
          border-radius: 6px !important;
          padding: 10px 14px !important;
          box-shadow: none !important;
        }
        .leaflet-tooltip-top.tooltip-apiario:before {
          border-top-color: #12221a !important;
        }
        .leaflet-control-zoom a {
          background-color: #12221a !important;
          color: #e3a12f !important;
          border-color: rgba(227, 161, 47, 0.2) !important;
        }
        .leaflet-control-attribution {
          background: rgba(18, 34, 26, 0.75) !important;
          color: #a8b5a0 !important;
        }
        .leaflet-control-attribution a {
          color: #f3cd7f !important;
        }
        .leaflet-interactive {
          transition: opacity 0.4s ease, stroke-width 0.4s ease;
        }
      `}</style>

      <MapContainer center={centro} zoom={12} scrollWheelZoom={false} className="h-full w-full">
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        />

        {APIARIOS.map((p) => {
          const cor = corDe(p.floracao);
          const apagado = ativo !== null && ativo !== p.floracao;
          return (
            <CircleMarker
              key={p.nome}
              center={[p.lat, p.lon]}
              radius={ativo === p.floracao ? 13 : 9}
              pathOptions={{
                color: cor,
                fillColor: cor,
                fillOpacity: apagado ? 0.12 : 0.85,
                opacity: apagado ? 0.25 : 1,
                weight: ativo === p.floracao ? 4 : 2,
              }}
            >
              <Tooltip direction="top" offset={[0, -10]} opacity={1} className="tooltip-apiario">
                <span style={{ color: cor }} className="block font-display text-[13px] italic">
                  {nomeDe(p.floracao)}
                </span>
                <span className="block text-[14px] font-semibold">{p.nome}</span>
                <span className="block text-[11px] text-[#a8b5a0]">{p.local}</span>
                <span className="num mt-1 block text-[11px] text-[#a8b5a0]">
                  {Math.abs(p.lat).toFixed(4)}°S · {Math.abs(p.lon).toFixed(4)}°W
                </span>
              </Tooltip>
            </CircleMarker>
          );
        })}
      </MapContainer>

      <div className="pointer-events-none absolute right-4 bottom-8 z-[500] rounded-[4px] border border-mel/25 bg-mata-escuro/85 px-3 py-1.5 font-display text-[13px] italic text-mel-claro">
        {APIARIOS.length} apiários · amostra
      </div>
    </div>
  );
}
