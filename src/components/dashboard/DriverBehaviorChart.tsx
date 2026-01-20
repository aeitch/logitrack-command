import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { Shield, TrendingUp, AlertTriangle } from 'lucide-react';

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
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-sm">Driver Behavior Analytics</h3>
        <div className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground">Last 24h</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="space-y-3">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <div className="w-2 h-2 rounded-full bg-destructive"></div>
              <span className="text-xs text-muted-foreground uppercase">Harsh Braking Events</span>
            </div>
            <div className="h-16">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                  <defs>
                    <linearGradient id="harshGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#EF4444" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#EF4444" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <Area 
                    type="monotone" 
                    dataKey="harsh" 
                    stroke="#EF4444" 
                    fill="url(#harshGradient)"
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2 mb-1">
              <div className="w-2 h-2 rounded-full bg-warning"></div>
              <span className="text-xs text-muted-foreground uppercase">Speeding Incidents</span>
            </div>
            <div className="h-16">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data}>
                  <Line 
                    type="monotone" 
                    dataKey="speeding" 
                    stroke="#F59E0B" 
                    strokeWidth={2}
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="flex flex-col items-center justify-center p-4 rounded-xl bg-gradient-to-br from-success/10 to-success/5 border border-success/20"
        >
          <Shield className="w-8 h-8 text-success mb-2" />
          <div className="text-center">
            <p className="text-xs text-muted-foreground uppercase mb-1">Driver Safety Score</p>
            <motion.p 
              key={safetyScore}
              initial={{ scale: 1.2 }}
              animate={{ scale: 1 }}
              className="text-4xl font-bold font-mono text-success"
            >
              {safetyScore}<span className="text-lg text-muted-foreground">/100</span>
            </motion.p>
          </div>
          <div className="flex items-center gap-1 mt-2 text-success text-xs">
            <TrendingUp className="w-3 h-3" />
            <span>+5% vs last month</span>
          </div>
        </motion.div>
      </div>

      {/* Behavior Summary */}
      <div className="mt-auto pt-4 border-t border-border/50">
        <div className="grid grid-cols-3 gap-3">
          <div className="text-center p-2 rounded-lg bg-secondary/30">
            <p className="text-lg font-bold font-mono text-foreground">156</p>
            <p className="text-[10px] text-muted-foreground">Total Events</p>
          </div>
          <div className="text-center p-2 rounded-lg bg-secondary/30">
            <p className="text-lg font-bold font-mono text-success">-23%</p>
            <p className="text-[10px] text-muted-foreground">Reduction</p>
          </div>
          <div className="text-center p-2 rounded-lg bg-secondary/30">
            <p className="text-lg font-bold font-mono text-primary">A+</p>
            <p className="text-[10px] text-muted-foreground">Fleet Grade</p>
          </div>
        </div>
      </div>
    </div>
  );
}
