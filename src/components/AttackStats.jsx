import React from 'react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { BarChart3 } from 'lucide-react';

const COLORS = ['#00f0ff', '#ff003c', '#00ff41', '#facc15', '#a855f7'];

const AttackStats = ({ stats }) => {
  if (!stats) return null;

  const { attackTypes, attacksOverTime, targetedPorts } = stats;

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-zinc-950 border border-zinc-700 p-2 rounded text-zinc-300 text-xs shadow-lg shadow-black">
          <p className="mr-2 font-bold mb-1">{label}</p>
          {payload.map((entry, index) => (
            <p key={index} style={{ color: entry.color }}>
              {entry.name}: {entry.value}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-4 shadow-lg h-full flex flex-col">
      <div className="flex items-center gap-2 mb-4">
        <BarChart3 className="text-neon-blue w-5 h-5 drop-shadow-[0_0_8px_rgba(0,240,255,0.8)]" />
        <h2 className="text-lg font-bold uppercase tracking-wider text-zinc-200">Attack Statistics</h2>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 flex-1">
        
        {/* Attacks Over Time Line Chart */}
        <div className="col-span-1 xl:col-span-2 bg-zinc-950/50 p-2 rounded border border-zinc-800/50 h-48">
          <h3 className="text-xs text-zinc-400 mb-2 uppercase tracking-wide">Attacks Over Time</h3>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={attacksOverTime}>
              <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
              <XAxis dataKey="time" stroke="#71717a" fontSize={10} tickLine={false} axisLine={false} />
              <YAxis stroke="#71717a" fontSize={10} tickLine={false} axisLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Line type="monotone" dataKey="attacks" stroke="#00f0ff" strokeWidth={2} dot={{ r: 2, fill: '#00f0ff', strokeWidth: 0 }} activeDot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Attack Types Bar Chart */}
        <div className="bg-zinc-950/50 p-2 rounded border border-zinc-800/50 h-48">
          <h3 className="text-xs text-zinc-400 mb-2 uppercase tracking-wide">Attack Types Distribution</h3>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={attackTypes} layout="vertical" margin={{ top: 0, right: 30, left: 20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#27272a" horizontal={false} />
              <XAxis type="number" stroke="#71717a" fontSize={10} hide />
              <YAxis dataKey="name" type="category" stroke="#71717a" fontSize={10} width={80} tickLine={false} axisLine={false} />
              <Tooltip content={<CustomTooltip />} cursor={{fill: '#27272a', opacity: 0.4}} />
              <Bar dataKey="value" fill="#ff003c" radius={[0, 4, 4, 0]}>
                {attackTypes.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Targeted Ports Pie Chart */}
        <div className="bg-zinc-950/50 p-2 rounded border border-zinc-800/50 h-48 flex flex-col items-center relative">
          <h3 className="text-xs text-zinc-400 mb-2 w-full text-left uppercase tracking-wide">Most Targeted Ports</h3>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={targetedPorts} cx="50%" cy="50%" innerRadius={30} outerRadius={60} paddingAngle={2} dataKey="value" stroke="none">
                {targetedPorts.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
              <Legend iconType="circle" wrapperStyle={{ fontSize: '10px' }} layout="vertical" verticalAlign="middle" align="right" />
            </PieChart>
          </ResponsiveContainer>
        </div>

      </div>
    </div>
  );
};

export default AttackStats;
