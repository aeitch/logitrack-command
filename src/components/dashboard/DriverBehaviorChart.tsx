import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { AreaChart, Area, LineChart, Line, ResponsiveContainer } from 'recharts';
import { Shield, TrendingUp } from 'lucide-react';

const generateChartData = () => {
  return Array.from({ length: 12 }, (_, i) => ({
    time: `${String(i * 2).padStart(2, '0')}:00`,
    harsh: Math.floor(Math.random() * 20) + 5,
    speeding: Math.floor(Math.random() * 15) + 3,
    optimal: Math.floor(Math.random() * 30) + 60,
  }));
};

export function DriverBehaviorChart() {
  const [data, setData] = useState(generateChartData());
  const [safetyScore, setSafetyScore] = useState(92);

  useEffect(() => {
    const interval = setInterval(() => {
      setData(generateChartData());
      setSafetyScore(Math.floor(Math.random() * 8) + 90);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="glass-panel-dark p-4 h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold text-sm">Driver Behavior Analytics</h3>
        <span className="text-[10px] text-muted-foreground">Last 24h</span>
      </div>

      {/* Main Content */}
      <div className="flex-1 grid grid-cols-2 gap-3 min-h-0">
        {/* Charts Column */}
        <div className="flex flex-col gap-2">
          <div className="flex-1 min-h-0">
            <div className="flex items-center gap-1.5 mb-1">
              <div className="w-1.5 h-1.5 rounded-full bg-destructive"></div>
              <span className="text-[10px] text-muted-foreground uppercase tracking-wide">Harsh Braking</span>
            </div>
            <div className="h-[50px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                  <defs>
                    <linearGradient id="harshGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(var(--destructive))" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="hsl(var(--destructive))" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <Area 
                    type="monotone" 
                    dataKey="harsh" 
                    stroke="hsl(var(--destructive))" 
                    fill="url(#harshGradient)"
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="flex-1 min-h-0">
            <div className="flex items-center gap-1.5 mb-1">
              <div className="w-1.5 h-1.5 rounded-full bg-warning"></div>
              <span className="text-[10px] text-muted-foreground uppercase tracking-wide">Speeding</span>
            </div>
            <div className="h-[50px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data}>
                  <Line 
                    type="monotone" 
                    dataKey="speeding" 
                    stroke="hsl(var(--warning))" 
                    strokeWidth={2}
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Safety Score */}
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="flex flex-col items-center justify-center p-3 rounded-xl bg-gradient-to-br from-success/10 to-success/5 border border-success/20"
        >
          <Shield className="w-6 h-6 text-success mb-1" />
          <p className="text-[10px] text-muted-foreground uppercase mb-0.5">Driver Safety Score</p>
          <motion.p 
            key={safetyScore}
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            className="text-3xl font-bold font-mono text-success"
          >
            {safetyScore}<span className="text-sm text-muted-foreground">/100</span>
          </motion.p>
          <div className="flex items-center gap-1 mt-1 text-success text-[10px]">
            <TrendingUp className="w-3 h-3" />
            <span>+5% vs last month</span>
          </div>
        </motion.div>
      </div>

      {/* Footer Stats */}
      <div className="mt-3 pt-3 border-t border-border/50">
        <div className="grid grid-cols-3 gap-2">
          <div className="text-center p-2 rounded-lg bg-secondary/30">
            <p className="text-base font-bold font-mono text-foreground">156</p>
            <p className="text-[9px] text-muted-foreground uppercase">Total Events</p>
          </div>
          <div className="text-center p-2 rounded-lg bg-secondary/30">
            <p className="text-base font-bold font-mono text-success">-23%</p>
            <p className="text-[9px] text-muted-foreground uppercase">Reduction</p>
          </div>
          <div className="text-center p-2 rounded-lg bg-secondary/30">
            <p className="text-base font-bold font-mono text-primary">A+</p>
            <p className="text-[9px] text-muted-foreground uppercase">Fleet Grade</p>
          </div>
        </div>
      </div>
    </div>
  );
}
