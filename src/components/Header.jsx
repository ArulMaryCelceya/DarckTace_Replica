import React from 'react';
import { Shield, Activity, Users } from 'lucide-react';

const Header = ({ systemRunning = true, activeAttackers = 0 }) => {
  return (
    <header className="flex justify-between items-center p-4 bg-zinc-900 border-b border-zinc-800 shadow-md shadow-neon-blue/10">
      <div className="flex items-center gap-3">
        <Shield className="text-neon-blue w-8 h-8 drop-shadow-[0_0_8px_rgba(0,240,255,0.8)]" />
        <h1 className="text-2xl font-bold tracking-wider text-zinc-100 uppercase">
          DarkTrace <span className="text-neon-blue">Replica</span>
          <span className="text-xs ml-2 text-zinc-400 normal-case hidden sm:inline-block">Adaptive Honeypot Network</span>
        </h1>
      </div>
      
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2">
          <Activity className={`w-5 h-5 ${systemRunning ? 'text-neon-green drop-shadow-[0_0_8px_rgba(0,255,65,0.8)]' : 'text-neon-red'}`} />
          <span className="text-sm font-medium tracking-wide">
            SYSTEM: <span className={systemRunning ? 'text-neon-green' : 'text-neon-red'}>{systemRunning ? 'ONLINE' : 'OFFLINE'}</span>
          </span>
        </div>
        
        <div className="flex items-center gap-2 bg-zinc-950 px-3 py-1 rounded-md border border-zinc-800">
          <Users className="text-neon-red w-4 h-4" />
          <span className="text-sm font-medium text-zinc-300">Active Attackers:</span>
          <span className="text-lg font-bold text-neon-red drop-shadow-[0_0_5px_rgba(255,0,60,0.8)]">{activeAttackers}</span>
        </div>
      </div>
    </header>
  );
};

export default Header;
