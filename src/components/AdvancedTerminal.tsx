import { useState, useEffect } from 'react';

const agentThoughts = [
  '> Patient Intent: Urgent Triage',
  '> Slot Secured: 14:00 PM',
  '> Revenue Impact: +₹12,500',
  '> Automation Rate: 97%',
  '> System Load: 34%',
  '> Response Time: 2.7s',
  '> Agent Status: ACTIVE',
  '> Queue: 0 pending',
  '> Success Rate: 99.2%'
];

const AdvancedTerminal = () => {
  const [thoughts, setThoughts] = useState<string[]>([]);
  const [currentThought, setCurrentThought] = useState('');

  useEffect(() => {
    const interval = setInterval(() => {
      const randomThought = agentThoughts[Math.floor(Math.random() * agentThoughts.length)];
      setCurrentThought(randomThought);
      
      setThoughts(prev => {
        const newThoughts = [...prev, randomThought];
        return newThoughts.slice(-5); // Keep last 5 thoughts
      });
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="glass-terminal-3d rounded-lg p-3 font-mono text-xs leading-relaxed h-[120px] w-[200px] overflow-hidden absolute right-32 top-1/2 -translate-y-1/2 hover:rotateY(0deg) transition-transform duration-700 hidden md:block">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-3 h-3 rounded-full bg-red-500/70" />
        <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
        <div className="w-3 h-3 rounded-full bg-green-500/70" />
        <span className="ml-2 text-muted-foreground text-[10px] font-mono">clinicflow-agent.ts</span>
      </div>
      <div className="space-y-1 overflow-hidden">
        {thoughts.map((thought, index) => (
          <div 
            key={index} 
            className="text-electric-cyan opacity-0 animate-fadeIn"
            style={{
              animationDelay: `${index * 0.1}s`
            }}
          >
            {thought}
          </div>
        ))}
        {currentThought && (
          <div className="text-electric-cyan">
            {currentThought}
            <span className="animate-pulse">▊</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdvancedTerminal;
