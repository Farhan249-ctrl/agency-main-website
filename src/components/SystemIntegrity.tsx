import { useState, useEffect } from 'react';

const SystemIntegrity = () => {
  const [activeNodes, setActiveNodes] = useState(12);
  const [uptime, setUptime] = useState('99.998%');
  const [lastDeployment, setLastDeployment] = useState(new Date().toLocaleDateString());

  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate real-time updates
      setActiveNodes(prev => prev + Math.floor(Math.random() * 3) - 1);
      setUptime(prev => {
        const current = parseFloat(prev);
        const newUptime = Math.min(99.999, current + (Math.random() - 0.5) * 0.001);
        return newUptime.toFixed(3) + '%';
      });
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-surface border border-border-custom rounded-lg p-6 mb-8">
      <div className="text-xs font-mono text-muted-foreground mb-4 uppercase tracking-widest">System Integrity</div>
      <div className="grid grid-cols-3 gap-6">
        <div className="text-center">
          <div className="terminal-box">
            <div className="font-mono font-bold text-2xl text-electric-cyan">
              {activeNodes}
              <span className="terminal-cursor"></span>
            </div>
          </div>
          <div className="text-xs text-muted-foreground mt-2 uppercase tracking-widest">Active Nodes</div>
        </div>
        <div className="text-center">
          <div className="terminal-box">
            <div className="font-mono font-bold text-2xl text-electric-cyan">
              {uptime}
              <span className="terminal-cursor"></span>
            </div>
          </div>
          <div className="text-xs text-muted-foreground mt-2 uppercase tracking-widest">Uptime</div>
        </div>
        <div className="text-center">
          <div className="terminal-box">
            <div className="font-mono text-sm text-electric-cyan">
              {lastDeployment}
              <span className="terminal-cursor"></span>
            </div>
          </div>
          <div className="text-xs text-muted-foreground mt-2 uppercase tracking-widest">Last Deployment</div>
        </div>
      </div>
    </div>
  );
};

export default SystemIntegrity;
