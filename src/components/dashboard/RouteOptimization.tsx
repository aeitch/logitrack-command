import { motion } from 'framer-motion';
import { Brain, Zap, TrendingUp, Clock, Fuel, Users } from 'lucide-react';

const optimizationMetrics = [
  { label: 'Time Saved', value: '35%', icon: Clock, color: 'text-primary' },
  { label: 'Fuel Reduction', value: '28%', icon: Fuel, color: 'text-success' },
  { label: 'Customer Retention', value: '+35%', icon: Users, color: 'text-accent' },
  { label: 'Latency Reduction', value: '< 50ms', icon: Zap, color: 'text-warning' },
];

export function RouteOptimization() {
  return (
    <div className="glass-panel-dark p-4 h-full">
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 border border-primary/30">
          <Brain className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h3 className="font-semibold text-sm">AI-Driven Route Optimization</h3>
          <p className="text-xs text-muted-foreground">Machine learning powered logistics</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-4">
        {optimizationMetrics.map((metric, index) => {
          const Icon = metric.icon;
          return (
            <motion.div 
              key={metric.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="p-3 rounded-lg bg-secondary/30 border border-border/30 text-center"
            >
              <Icon className={`w-4 h-4 ${metric.color} mx-auto mb-1`} />
              <p className={`text-lg font-bold font-mono ${metric.color}`}>{metric.value}</p>
              <p className="text-[10px] text-muted-foreground">{metric.label}</p>
            </motion.div>
          );
        })}
      </div>

      <div className="space-y-3">
        <div className="p-3 rounded-lg bg-gradient-to-r from-primary/10 to-transparent border-l-2 border-primary">
          <p className="text-xs font-medium">Real-time Traffic Analysis</p>
          <p className="text-[10px] text-muted-foreground mt-1">
            Dynamic rerouting based on live traffic data and historical patterns
          </p>
        </div>

        <div className="p-3 rounded-lg bg-gradient-to-r from-success/10 to-transparent border-l-2 border-success">
          <p className="text-xs font-medium">Multi-tenant Data Isolation</p>
          <p className="text-[10px] text-muted-foreground mt-1">
            Secure tenant partitioning with dedicated routing algorithms
          </p>
        </div>

        <div className="p-3 rounded-lg bg-gradient-to-r from-accent/10 to-transparent border-l-2 border-accent">
          <p className="text-xs font-medium">Predictive ETAs</p>
          <p className="text-[10px] text-muted-foreground mt-1">
            ML-powered arrival predictions with 98.5% accuracy
          </p>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-border/50">
        <div className="flex items-center justify-between">
          <span className="text-xs text-muted-foreground">SLA Compliance</span>
          <span className="text-xs font-bold text-success font-mono">99.7%</span>
        </div>
        <div className="mt-2 h-2 bg-secondary rounded-full overflow-hidden">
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
