import { motion } from 'framer-motion';
import { Truck, Activity, Zap, Users, Map } from 'lucide-react';
import { DashboardSidebar } from '@/components/layout/DashboardSidebar';
import { DashboardHeader } from '@/components/layout/DashboardHeader';
import { MetricCard } from '@/components/dashboard/MetricCard';
import { LiveTrackingPanel } from '@/components/dashboard/LiveTrackingPanel';
import { DriverBehaviorChart } from '@/components/dashboard/DriverBehaviorChart';
import { FleetTable } from '@/components/dashboard/FleetTable';
import { SystemHealthPanel } from '@/components/dashboard/SystemHealthPanel';
import { BillingModule } from '@/components/dashboard/BillingModule';
import { RouteOptimization } from '@/components/dashboard/RouteOptimization';
import { FleetMap } from '@/components/dashboard/FleetMap';
import { Suspense } from 'react';

const MapFallback = () => (
  <div className="glass-panel-dark h-full flex items-center justify-center">
    <div className="text-center">
      <Map className="w-12 h-12 text-primary mx-auto mb-3 animate-pulse" />
      <p className="text-sm text-muted-foreground">Loading map...</p>
    </div>
  </div>
);

const Index = () => {
  return (
    <div className="min-h-screen bg-background flex w-full">
      <DashboardSidebar />
      
      <div className="flex-1 flex flex-col min-w-0">
        <DashboardHeader />
        
        <main className="flex-1 p-4 lg:p-6 overflow-auto">
          {/* Top Metrics Row */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4 mb-4 lg:mb-6"
          >
            <MetricCard
              title="Total Active Vehicles"
              value="12,847"
              change="+234 today"
              changeType="positive"
              icon={Truck}
              iconColor="text-primary"
              subtitle="Across all tenants"
            />
            <MetricCard
              title="System Uptime"
              value="99.97%"
              change="SLA Compliant"
              changeType="positive"
              icon={Activity}
              iconColor="text-success"
              subtitle="Last 30 days"
            />
            <MetricCard
              title="Operational Efficiency"
              value="40%"
              change="+8% vs baseline"
              changeType="positive"
              icon={Zap}
              iconColor="text-accent"
              subtitle="Cost reduction achieved"
            />
            <MetricCard
              title="Customer Retention"
              value="35%"
              change="AI-optimized routes"
              changeType="positive"
              icon={Users}
              iconColor="text-warning"
              subtitle="Increase YoY"
            />
          </motion.div>

          {/* Map + Live Tracking Row */}
          <div className="flex flex-col xl:flex-row gap-4 mb-4 lg:mb-6">
            <motion.div 
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
              className="flex-1 xl:flex-[2] h-[350px] lg:h-[380px]"
            >
              <Suspense fallback={<MapFallback />}>
                <FleetMap />
              </Suspense>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="xl:w-[380px] h-[350px] lg:h-[380px]"
            >
              <LiveTrackingPanel />
            </motion.div>
          </div>

          {/* Analytics Row - 4 equal cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 mb-4 lg:mb-6">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="h-[320px]"
            >
              <DriverBehaviorChart />
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              className="h-[320px]"
            >
              <RouteOptimization />
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="h-[320px]"
            >
              <BillingModule />
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45 }}
              className="h-[320px]"
            >
              <SystemHealthPanel />
            </motion.div>
          </div>

          {/* Fleet Table - Full Width */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <FleetTable />
          </motion.div>
        </main>
      </div>
    </div>
  );
};

export default Index;
