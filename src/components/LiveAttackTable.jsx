import React from 'react';
import { Activity } from 'lucide-react';

const LiveAttackTable = ({ attacks }) => {
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-4 shadow-lg overflow-hidden h-full flex flex-col">
      <div className="flex items-center gap-2 mb-4">
        <Activity className="text-neon-red w-5 h-5 animate-pulse" />
        <h2 className="text-lg font-bold uppercase tracking-wider text-zinc-200">Live Attack Feed</h2>
      </div>
      
      <div className="overflow-x-auto flex-1">
        <table className="w-full text-left text-sm whitespace-nowrap">
          <thead className="bg-zinc-950 text-zinc-400 text-xs uppercase border-b border-zinc-800">
            <tr>
              <th className="px-4 py-3">Attacker IP</th>
              <th className="px-4 py-3">Country</th>
              <th className="px-4 py-3">Attack Type</th>
              <th className="px-4 py-3">Target Port</th>
              <th className="px-4 py-3">Duration</th>
              <th className="px-4 py-3">Honeypot Triggered</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800/50">
            {attacks.map((attack) => (
              <tr key={attack.id} className="hover:bg-zinc-800/50 transition-colors group">
                <td className="px-4 py-3 font-mono text-neon-red group-hover:text-red-400">{attack.ip}</td>
                <td className="px-4 py-3 text-zinc-300">{attack.country}</td>
                <td className="px-4 py-3 text-zinc-300">{attack.type}</td>
                <td className="px-4 py-3 text-neon-blue font-mono">{attack.targetPort}</td>
                <td className="px-4 py-3 text-zinc-400">{attack.duration}</td>
                <td className="px-4 py-3">
                  <span className="bg-neon-blue/10 text-neon-blue border border-neon-blue/30 px-2 py-1 rounded text-xs">
                    {attack.honeypot}
                  </span>
                </td>
              </tr>
            ))}
            {attacks.length === 0 && (
              <tr>
                <td colSpan="6" className="px-4 py-8 text-center text-zinc-500">
                  No active attacks detected
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <div className="mt-2 text-xs text-zinc-500 text-right">
        Updating in real-time...
      </div>
    </div>
  );
};

export default LiveAttackTable;
