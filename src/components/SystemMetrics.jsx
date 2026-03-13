import React from 'react';
import { Target, Server, Crosshair, Clock } from 'lucide-react';

const SystemMetrics = ({ metrics }) => {
  if (!metrics) return null;

  const MetricCard = ({ icon: Icon, title, value, colorClass }) => (
    <div className="bg-zinc-950/80 border border-zinc-800 rounded p-4 flex flex-col items-center justify-center relative overflow-hidden group">
      <div className={`absolute -right-4 -top-4 w-12 h-12 bg-${colorClass.split('-')[1]}/5 rounded-full blur-xl group-hover:bg-${colorClass.split('-')[1]}/20 transition-all duration-500`}></div>
      <Icon className={`w-6 h-6 mb-2 ${colorClass}`} />
      <span className={`text-2xl font-black tracking-widest ${colorClass}`}>{value}</span>
      <span className="text-[10px] text-zinc-500 uppercase tracking-widest mt-1 text-center font-semibold">{title}</span>
    </div>
  );

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-4 shadow-lg flex flex-col h-full">
      <div className="flex items-center gap-2 mb-4">
        <Target className="text-zinc-300 w-5 h-5" />
        <h2 className="text-lg font-bold uppercase tracking-wider text-zinc-200">System Metrics</h2>
      </div>
      
      <div className="grid grid-cols-2 gap-3 flex-1 content-between">
        <MetricCard 
          icon={Crosshair} 
          title="Total Attacks" 
          value={metrics.totalAttacksToday} 
          colorClass="text-neon-red drop-shadow-[0_0_5px_rgba(255,0,60,0.8)]"
        />
        <MetricCard 
          icon={Server} 
          title="Active Traps" 
          value={metrics.activeHoneypots} 
          colorClass="text-neon-green drop-shadow-[0_0_5px_rgba(0,255,65,0.8)]"
        />
        <MetricCard 
          icon={Target} 
          title="AI Executions" 
          value={metrics.aiActionsExecuted} 
          colorClass="text-neon-blue drop-shadow-[0_0_5px_rgba(0,240,255,0.8)]"
        />
        <MetricCard 
          icon={Clock} 
          title="Avg Session" 
          value={metrics.avgSessionTime} 
          colorClass="text-zinc-300"
        />
      </div>
    </div>
  );
};

export default SystemMetrics;
