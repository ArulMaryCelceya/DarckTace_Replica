import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import LiveAttackTable from '../components/LiveAttackTable';
import AttackStats from '../components/AttackStats';
import AIDecisions from '../components/AIDecisions';
import HoneypotStatus from '../components/HoneypotStatus';
import GlobalMap from '../components/GlobalMap';
import SystemMetrics from '../components/SystemMetrics';

import { getAttacks, getStats, getHoneypots, getAIDecisions, getSystemMetrics } from '../services/api';
import { socket } from '../services/socket';

const Dashboard = () => {
  const [attacks, setAttacks] = useState([]);
  const [stats, setStats] = useState(null);
  const [honeypots, setHoneypots] = useState([]);
  const [decisions, setDecisions] = useState([]);
  const [metrics, setMetrics] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [systemRunning, setSystemRunning] = useState(true);

  const fetchData = async () => {
    try {
      const [attacksData, statsData, honeypotsData, decisionsData, metricsData] = await Promise.all([
        getAttacks(),
        getStats(),
        getHoneypots(),
        getAIDecisions(),
        getSystemMetrics()
      ]);

      setAttacks(attacksData);
      setStats(statsData);
      setHoneypots(honeypotsData);
      setDecisions(decisionsData);
      setMetrics(metricsData);
      setIsLoading(false);
    } catch (error) {
      console.error("Error fetching Dashboard Data:", error);
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();

    // Setup Socket.io Event Listeners
    socket.on('connect', () => {
      console.log('Connected to SOC backend server');
      setSystemRunning(true);
    });

    socket.on('disconnect', () => {
      console.log('Disconnected from SOC backend server');
      setSystemRunning(false);
    });

    socket.on('newAttack', (newAttack) => {
      setAttacks((prev) => [newAttack, ...prev].slice(0, 50)); // Keep last 50
    });

    socket.on('statsUpdate', (updatedStats) => {
      setStats((prev) => ({ ...prev, ...updatedStats }));
    });

    socket.on('honeypotUpdate', (updatedHoneypots) => {
      setHoneypots(updatedHoneypots);
    });

    socket.on('aiDecision', (newDecision) => {
      setDecisions((prev) => [newDecision, ...prev].slice(0, 50));
    });

    socket.on('metricUpdate', (updatedMetrics) => {
      setMetrics((prev) => ({ ...prev, ...updatedMetrics }));
    });

    // Cleanup listeners
    return () => {
      socket.off('connect');
      socket.off('disconnect');
      socket.off('newAttack');
      socket.off('statsUpdate');
      socket.off('honeypotUpdate');
      socket.off('aiDecision');
      socket.off('metricUpdate');
    };
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-zinc-950 flex flex-col items-center justify-center text-neon-blue font-mono">
        <div className="w-16 h-16 border-4 border-zinc-800 border-t-neon-blue rounded-full animate-spin mb-4"></div>
        <p className="animate-pulse tracking-widest text-sm uppercase">Initializing SOC Interface...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col font-sans overflow-hidden">
      <Header systemRunning={systemRunning} activeAttackers={attacks.length} />
      
      <main className="flex-1 p-4 overflow-y-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 h-full">
          
          <div className="md:col-span-12 lg:col-span-8 flex flex-col gap-4">
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 h-96">
              <div className="lg:col-span-2 shadow-neon-red/5">
                <GlobalMap />
              </div>
              <div className="lg:col-span-1">
                <SystemMetrics metrics={metrics} />
              </div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 flex-1 min-h-[400px]">
              <div className="h-full">
                <LiveAttackTable attacks={attacks} />
              </div>
              <div className="h-full">
                <AttackStats stats={stats} />
              </div>
            </div>
            
          </div>

          <div className="md:col-span-12 lg:col-span-4 flex flex-col gap-4">
            <div className="flex-1 min-h-[300px]">
              <AIDecisions decisions={decisions} />
            </div>
            <div className="flex-none shadow-neon-blue/5 min-h-[250px]">
              <HoneypotStatus honeypots={honeypots} />
            </div>
          </div>
          
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
