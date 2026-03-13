import React from 'react';
import { Cpu, ChevronRight } from 'lucide-react';

const AIDecisions = ({ decisions }) => {
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-4 shadow-lg shadow-neon-blue/5 flex flex-col h-full">
      <div className="flex items-center gap-2 mb-4">
        <Cpu className="text-neon-blue w-5 h-5 drop-shadow-[0_0_8px_rgba(0,240,255,0.8)]" />
        <h2 className="text-lg font-bold uppercase tracking-wider text-zinc-200">AI Decisions</h2>
      </div>
      
      <div className="flex-1 overflow-y-auto pr-1">
        <ul className="space-y-3">
          {decisions.map((decision) => (
            <li key={decision.id} className="bg-zinc-950/80 border-l border-neon-blue p-3 flex items-start group hover:bg-zinc-800 transition-colors">
              <ChevronRight className="w-4 h-4 text-neon-blue mt-0.5 flex-shrink-0 opacity-50 group-hover:opacity-100" />
              <div className="ml-2 flex flex-col">
                <span className="text-[10px] text-zinc-500 font-mono mb-1">{decision.time}</span>
                <span className="text-sm font-medium text-zinc-300 group-hover:text-white transition-colors">
                  {decision.action}
                </span>
              </div>
            </li>
          ))}
          {decisions.length === 0 && (
            <li className="text-sm text-zinc-500 italic p-2 text-center">
              Awaiting AI reinforcement learning analysis...
            </li>
          )}
        </ul>
      </div>
    </div>
  );
};

export default AIDecisions;
