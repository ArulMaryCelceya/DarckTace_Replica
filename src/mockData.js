export const mockAttacks = [
  { id: 1, ip: '192.168.1.105', country: 'RU', type: 'SSH Brute Force', targetPort: 22, duration: '2m 14s', honeypot: 'Cowrie' },
  { id: 2, ip: '10.0.0.42', country: 'CN', type: 'SQL Injection', targetPort: 3306, duration: '5m 30s', honeypot: 'Database Trap' },
  { id: 3, ip: '172.16.0.8', country: 'KP', type: 'Web Probing', targetPort: 80, duration: '12s', honeypot: 'Web Trap' },
  { id: 4, ip: '8.8.8.8', country: 'US', type: 'FTP Login Attempt', targetPort: 21, duration: '1m 05s', honeypot: 'FTP Honeypot' },
  { id: 5, ip: '104.24.1.99', country: 'BR', type: 'DDoS Attempt', targetPort: 443, duration: '45s', honeypot: 'Web Trap' },
  { id: 6, ip: '51.38.1.20', country: 'FR', type: 'SSH Brute Force', targetPort: 22, duration: '3m 10s', honeypot: 'Cowrie' },
];

export const mockStats = {
  attackTypes: [
    { name: 'SSH Brute Force', value: 450 },
    { name: 'SQL Injection', value: 300 },
    { name: 'Web Probing', value: 850 },
    { name: 'FTP Login', value: 200 },
    { name: 'DDoS', value: 150 },
  ],
  attacksOverTime: [
    { time: '00:00', attacks: 120 },
    { time: '04:00', attacks: 190 },
    { time: '08:00', attacks: 450 },
    { time: '12:00', attacks: 1050 },
    { time: '16:00', attacks: 800 },
    { time: '20:00', attacks: 500 },
  ],
  targetedPorts: [
    { name: 'Port 22 (SSH)', value: 400 },
    { name: 'Port 80 (HTTP)', value: 300 },
    { name: 'Port 443 (HTTPS)', value: 250 },
    { name: 'Port 3306 (MySQL)', value: 100 },
    { name: 'Port 21 (FTP)', value: 80 },
  ]
};

export const mockHoneypots = [
  { id: 1, name: 'SSH Honeypot (Cowrie)', status: 'ACTIVE' },
  { id: 2, name: 'FTP Honeypot', status: 'ACTIVE' },
  { id: 3, name: 'Web Trap', status: 'INACTIVE' },
  { id: 4, name: 'Database Trap', status: 'ACTIVE' },
];

export const mockAIDecisions = [
  { id: 1, time: '10:42:01', action: 'Deploy SSH Honeypot (High Confidence)' },
  { id: 2, time: '10:45:15', action: 'Open Fake Database Port (Adaptive Response)' },
  { id: 3, time: '11:02:40', action: 'Rotate Credentials (Evasion tactic)' },
  { id: 4, time: '11:15:22', action: 'Deploy Vulnerable Web Server (Baiting)' },
  { id: 5, time: '11:30:10', action: 'Block Malicious Subnet (Preventative)' },
];

export const mockSystemMetrics = {
  totalAttacksToday: 4215,
  activeHoneypots: 3,
  aiActionsExecuted: 142,
  avgSessionTime: '2m 14s',
};
