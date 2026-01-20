import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Server, Database, Cloud, Shield, CheckCircle, Activity } from 'lucide-react';

interface SystemComponent {
  name: string;
  status: 'operational' | 'degraded' | 'down';
  latency: number;
  icon: React.ElementType;
}

export function SystemHealthPanel() {
  const [systems, setSystems] = useState<SystemComponent[]>([
    { name: 'Laravel API', status: 'operational', latency: 12, icon: Server },
    { name: 'PostgreSQL', status: 'operational', latency: 3, icon: Database },
    { name: 'AWS ECS', status: 'operational', latency: 8, icon: Cloud },
    { name: 'Redis Cache', status: 'operational', latency: 1, icon: Activity },
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setSystems(prev => prev.map(sys => ({
        ...sys,
        latency: Math.max(1, sys.latency + Math.floor(Math.random() * 5) - 2),
        status: Math.random() > 0.98 ? 'degraded' : 'operational',
      })));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="glass-panel-dark p-4 h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold text-sm">System Health</h3>
        <span className="status-badge status-active text-[9px]">All Systems Operational</span>
      </div>

      {/* System Status List */}
      <div className="flex-1 space-y-2 min-h-0">
        {systems.map((system, index) => {
          const Icon = system.icon;
          return (
            <motion.div 
              key={system.name}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center justify-between p-2 rounded-lg bg-secondary/20"
            >
              <div className="flex items-center gap-2">
                <Icon className="w-3.5 h-3.5 text-muted-foreground" />
                <span className="text-[11px] font-medium">{system.name}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono text-muted-foreground">{system.latency}ms</span>
                <div 
                  className={`w-1.5 h-1.5 rounded-full ${system.status === 'operational' ? 'animate-pulse' : ''}`}
                  style={{ 
                    backgroundColor: system.status === 'operational' 
                      ? 'hsl(var(--success))' 
                      : system.status === 'degraded' 
                        ? 'hsl(var(--warning))' 
                        : 'hsl(var(--destructive))' 
                  }}
                />
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* CI/CD and DR Status */}
      <div className="mt-3 pt-3 border-t border-border/50">
        <div className="grid grid-cols-2 gap-2">
          <div className="p-2 rounded-lg bg-success/10 border border-success/20">
            <div className="flex items-center gap-1.5">
              <CheckCircle className="w-3.5 h-3.5 text-success" />
              <div>
                <p className="text-[10px] font-medium text-success">CI/CD Active</p>
                <p className="text-[9px] text-muted-foreground">Last deploy: 2m ago</p>
              </div>
            </div>
          </div>
          <div className="p-2 rounded-lg bg-primary/10 border border-primary/20">
            <div className="flex items-center gap-1.5">
              <Shield className="w-3.5 h-3.5 text-primary" />
              <div>
                <p className="text-[10px] font-medium text-primary">DR Active</p>
                <p className="text-[9px] text-muted-foreground">Multi-region</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tech Stack */}
      <div className="mt-3 pt-3 border-t border-border/50">
        <p className="text-[9px] text-muted-foreground uppercase tracking-wider mb-1.5">Tech Stack</p>
        <div className="flex flex-wrap gap-1">
          {['Laravel', 'Vue.js', 'AWS', 'PostgreSQL', 'Redis', 'Docker'].map(tech => (
            <span key={tech} className="px-1.5 py-0.5 text-[9px] rounded-full bg-secondary/50 text-muted-foreground">
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
