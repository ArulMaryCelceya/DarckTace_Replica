import React from 'react';
import { Globe } from 'lucide-react';
import { ComposableMap, Geographies, Geography, Marker } from 'react-simple-maps';

// This is a topojson that provides a lightweight world map
const geoUrl = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

// We map mock country codes to typical long/lat coords for the markers
const markers = [
  { markerOffset: -15, name: "RU", coordinates: [100.0, 60.0] },
  { markerOffset: -15, name: "CN", coordinates: [104.19, 35.86] },
  { markerOffset: -15, name: "KP", coordinates: [127.51, 40.33] },
  { markerOffset: -15, name: "US", coordinates: [-95.71, 37.09] },
  { markerOffset: -15, name: "BR", coordinates: [-51.92, -14.23] },
  { markerOffset: -15, name: "FR", coordinates: [2.21, 46.22] }
];

const GlobalMap = () => {
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-4 shadow-lg flex flex-col h-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-zinc-800/20 to-zinc-900 border-opacity-50 relative overflow-hidden">
      
      {/* Background grid overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,240,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,240,255,0.03)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none"></div>

      <div className="flex items-center gap-2 mb-2 relative z-10">
        <Globe className="text-zinc-400 w-5 h-5 flex-shrink-0" />
        <h2 className="text-lg font-bold uppercase tracking-wider text-zinc-200">Global Threat Origins</h2>
      </div>
      
      <div className="flex-1 w-full h-full relative z-10 -mt-4">
        <ComposableMap
          projectionConfig={{
            scale: 140,
            center: [0, 20]
          }}
          style={{ width: "100%", height: "100%" }}
        >
          <Geographies geography={geoUrl}>
            {({ geographies }) =>
              geographies.map((geo) => (
                <Geography
                  key={geo.rsmKey}
                  geography={geo}
                  fill="#18181b"
                  stroke="#3f3f46"
                  strokeWidth={0.5}
                  style={{
                    default: { outline: "none" },
                    hover: { fill: "#27272a", outline: "none" },
                    pressed: { fill: "#18181b", outline: "none" },
                  }}
                />
              ))
            }
          </Geographies>

          {markers.map(({ name, coordinates, markerOffset }) => (
            <Marker key={name} coordinates={coordinates}>
              <circle r={4} fill="#ff003c" stroke="#fff" strokeWidth={1} className="animate-pulse" />
              <circle r={10} fill="#ff003c" opacity={0.3} className="animate-ping" />
              <text
                textAnchor="middle"
                y={markerOffset}
                style={{ fontFamily: "monospace", fill: "#e4e4e7", fontSize: '10px' }}
              >
                {name}
              </text>
            </Marker>
          ))}
        </ComposableMap>
      </div>

      <div className="absolute bottom-4 left-4 z-10 flex flex-col gap-1">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-neon-red animate-pulse"></span>
          <span className="text-[10px] text-zinc-400 uppercase tracking-wider">Active Attack Source</span>
        </div>
      </div>
    </div>
  );
};

export default GlobalMap;
