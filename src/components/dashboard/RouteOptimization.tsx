import { motion } from 'framer-motion';
import { Brain, Zap, Clock, Fuel, Users } from 'lucide-react';

const optimizationMetrics = [
  { label: 'Time Saved', value: '35%', icon: Clock, color: 'text-primary' },
  { label: 'Fuel Reduction', value: '28%', icon: Fuel, color: 'text-success' },
  { label: 'Customer Retention', value: '+35%', icon: Users, color: 'text-accent' },
  { label: 'Latency Reduction', value: '< 50ms', icon: Zap, color: 'text-warning' },
];

export function RouteOptimization() {
  return (
    <div className="glass-panel-dark p-4 h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center gap-2.5 mb-3">
        <div className="p-2 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 border border-primary/30">
          <Brain className="w-4 h-4 text-primary" />
        </div>
        <div className="min-w-0">
          <h3 className="font-semibold text-sm leading-tight">AI-Driven Route Optimization</h3>
          <p className="text-[10px] text-muted-foreground">Machine learning powered logistics</p>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 gap-2 mb-3">
        {optimizationMetrics.map((metric, index) => {
          const Icon = metric.icon;
          return (
            <motion.div 
              key={metric.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="p-2.5 rounded-lg bg-secondary/30 border border-border/30 text-center"
            >
              <Icon className={`w-3.5 h-3.5 ${metric.color} mx-auto mb-1`} />
              <p className={`text-base font-bold font-mono ${metric.color}`}>{metric.value}</p>
              <p className="text-[9px] text-muted-foreground leading-tight">{metric.label}</p>
            </motion.div>
          );
        })}
      </div>

      {/* Feature List */}
      <div className="flex-1 space-y-2 min-h-0 overflow-hidden">
        <div className="p-2.5 rounded-lg bg-gradient-to-r from-primary/10 to-transparent border-l-2 border-primary">
          <p className="text-[11px] font-medium">Real-time Traffic Analysis</p>
          <p className="text-[9px] text-muted-foreground mt-0.5 leading-relaxed">
            Dynamic rerouting based on live traffic data
          </p>
        </div>

        <div className="p-2.5 rounded-lg bg-gradient-to-r from-success/10 to-transparent border-l-2 border-success">
          <p className="text-[11px] font-medium">Multi-tenant Data Isolation</p>
          <p className="text-[9px] text-muted-foreground mt-0.5 leading-relaxed">
            Secure tenant partitioning with dedicated routing
          </p>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-3 pt-3 border-t border-border/50">
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-[10px] text-muted-foreground">SLA Compliance</span>
          <span className="text-[10px] font-bold text-success font-mono">99.7%</span>
        </div>
        <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: '99.7%' }}
            transition={{ duration: 1, delay: 0.5 }}
            className="h-full bg-gradient-to-r from-primary to-success rounded-full"
          />
        </div>
      </div>
    </div>
  );
}
