import React from 'react';
import { Server, Zap, AlertTriangle } from 'lucide-react';

const HoneypotStatus = ({ honeypots }) => {
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-4 shadow-lg flex flex-col h-full">
      <div className="flex items-center gap-2 mb-4">
        <Server className="text-zinc-300 w-5 h-5" />
        <h2 className="text-lg font-bold uppercase tracking-wider text-zinc-200">Honeypot Status</h2>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 flex-1 content-start">
        {honeypots.map((pot) => {
          const isActive = pot.status === 'ACTIVE';
          return (
            <div key={pot.id} className="bg-zinc-950 border border-zinc-800 rounded p-3 flex items-center justify-between group hover:border-zinc-700 transition duration-300">
              <div className="flex flex-col">
                <span className="text-sm font-semibold text-zinc-300 group-hover:text-white mb-1 truncate" title={pot.name}>
                  {pot.name}
                </span>
                <div className="flex items-center gap-1.5">
                  <span className="relative flex h-2 w-2">
                    {isActive && <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neon-green opacity-75"></span>}
                    <span className={`relative inline-flex rounded-full h-2 w-2 ${isActive ? 'bg-neon-green' : 'bg-zinc-600'}`}></span>
                  </span>
                  <span className={`text-[10px] font-bold tracking-wider ${isActive ? 'text-neon-green drop-shadow-[0_0_5px_rgba(0,255,65,0.5)]' : 'text-zinc-600'}`}>
                    {pot.status}
                  </span>
                </div>
              </div>
              
              <div className={`p-2 rounded-full ${isActive ? 'bg-neon-green/10 text-neon-green' : 'bg-zinc-800 text-zinc-500'}`}>
                {isActive ? <Zap className="w-4 h-4" /> : <AlertTriangle className="w-4 h-4" />}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default HoneypotStatus;
