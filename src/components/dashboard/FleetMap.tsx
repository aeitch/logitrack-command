import { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Navigation, Route, Truck } from 'lucide-react';

interface Vehicle {
  id: string;
  lat: number;
  lng: number;
  speed: number;
  status: 'active' | 'idle' | 'alert';
  driver: string;
  route: string;
}

const generateVehicles = (count: number): Vehicle[] => {
  return Array.from({ length: count }, (_, i) => ({
    id: `VH-${String(i + 1).padStart(4, '0')}`,
    lat: 37.7749 + (Math.random() - 0.5) * 0.3,
    lng: -122.4194 + (Math.random() - 0.5) * 0.3,
    speed: Math.floor(Math.random() * 65) + 15,
    status: Math.random() > 0.9 ? 'alert' : Math.random() > 0.15 ? 'active' : 'idle',
    driver: `Driver ${i + 1}`,
    route: `Route ${Math.floor(Math.random() * 50) + 1}`,
  }));
};

export function FleetMap() {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const intervalRef = useRef<NodeJS.Timeout>();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const initialVehicles = generateVehicles(150);
    setVehicles(initialVehicles);

    intervalRef.current = setInterval(() => {
      setVehicles(prev => prev.map(v => ({
        ...v,
        lat: v.lat + (Math.random() - 0.5) * 0.002,
        lng: v.lng + (Math.random() - 0.5) * 0.002,
        speed: Math.max(0, Math.min(80, v.speed + (Math.random() - 0.5) * 10)),
        status: Math.random() > 0.98 ? (Math.random() > 0.5 ? 'alert' : 'idle') : v.status,
      })));
    }, 2000);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  // Draw on canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * window.devicePixelRatio;
    canvas.height = rect.height * window.devicePixelRatio;
    ctx.scale(window.devicePixelRatio, window.devicePixelRatio);

    // Clear canvas
    ctx.fillStyle = '#0A1628';
    ctx.fillRect(0, 0, rect.width, rect.height);

    // Draw grid
    ctx.strokeStyle = '#1a2d4a';
    ctx.lineWidth = 0.5;
    for (let i = 0; i < rect.width; i += 40) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, rect.height);
      ctx.stroke();
    }
    for (let i = 0; i < rect.height; i += 40) {
      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(rect.width, i);
      ctx.stroke();
    }

    // Draw optimized route (green)
    ctx.strokeStyle = '#14B8A6';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(rect.width * 0.2, rect.height * 0.3);
    ctx.lineTo(rect.width * 0.4, rect.height * 0.25);
    ctx.lineTo(rect.width * 0.6, rect.height * 0.35);
    ctx.lineTo(rect.width * 0.8, rect.height * 0.3);
    ctx.stroke();

    // Draw old route (red dashed)
    ctx.strokeStyle = '#EF4444';
    ctx.lineWidth = 2;
    ctx.setLineDash([8, 4]);
    ctx.beginPath();
    ctx.moveTo(rect.width * 0.2, rect.height * 0.3);
    ctx.lineTo(rect.width * 0.25, rect.height * 0.5);
    ctx.lineTo(rect.width * 0.5, rect.height * 0.6);
    ctx.lineTo(rect.width * 0.75, rect.height * 0.4);
    ctx.lineTo(rect.width * 0.8, rect.height * 0.3);
    ctx.stroke();
    ctx.setLineDash([]);

    // Draw vehicles
    vehicles.forEach(v => {
      const x = ((v.lng + 122.6) / 0.5) * rect.width;
      const y = ((37.95 - v.lat) / 0.5) * rect.height;
      
      if (x >= 0 && x <= rect.width && y >= 0 && y <= rect.height) {
        ctx.beginPath();
        ctx.arc(x, y, 4, 0, Math.PI * 2);
        ctx.fillStyle = v.status === 'active' ? '#14B8A6' : v.status === 'alert' ? '#EF4444' : '#6B7280';
        ctx.fill();
        
        // Glow effect
        ctx.beginPath();
        ctx.arc(x, y, 6, 0, Math.PI * 2);
        ctx.strokeStyle = v.status === 'active' ? '#14B8A660' : v.status === 'alert' ? '#EF444460' : '#6B728060';
        ctx.lineWidth = 2;
        ctx.stroke();
      }
    });
  }, [vehicles]);

  const activeCount = vehicles.filter(v => v.status === 'active').length;
  const alertCount = vehicles.filter(v => v.status === 'alert').length;

  return (
    <div className="relative h-full w-full rounded-xl overflow-hidden border border-border/50 bg-[#0A1628]">
      <canvas 
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
        style={{ width: '100%', height: '100%' }}
      />

      {/* Route Legend */}
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="absolute top-4 left-4 glass-panel p-4 z-10"
      >
        <h4 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
          <Route className="w-4 h-4 text-primary" />
          Intelligent Route Suggestions
        </h4>
        <div className="space-y-2 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-4 h-0.5 bg-destructive" style={{ borderStyle: 'dashed' }}></div>
            <span className="text-muted-foreground">Old Route</span>
            <span className="text-destructive font-mono">1h 45m</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-0.5 bg-primary"></div>
            <span className="text-muted-foreground">Optimized Route</span>
            <span className="text-primary font-mono">1h 10m</span>
          </div>
        </div>
        <div className="mt-3 pt-3 border-t border-border">
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground text-xs">Time Saved:</span>
            <span className="text-success font-bold font-mono">35m</span>
          </div>
        </div>
      </motion.div>

      {/* Stats Panel */}
      <motion.div 
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="absolute top-4 right-4 glass-panel p-4 z-10"
      >
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center">
            <div className="flex items-center justify-center gap-1 mb-1">
              <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-xs text-muted-foreground">Active</span>
            </div>
            <span className="text-xl font-bold font-mono text-primary">{activeCount}</span>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center gap-1 mb-1">
              <div className="w-2 h-2 rounded-full bg-destructive animate-pulse" />
              <span className="text-xs text-muted-foreground">Alerts</span>
            </div>
            <span className="text-xl font-bold font-mono text-destructive">{alertCount}</span>
          </div>
        </div>
      </motion.div>

      {/* Active Vehicles Counter */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="absolute bottom-4 left-4 glass-panel px-4 py-2 z-10"
      >
        <div className="flex items-center gap-3">
          <Truck className="w-4 h-4 text-primary" />
          <span className="text-sm font-medium">{vehicles.length} Total Vehicles Tracked</span>
        </div>
      </motion.div>

      {/* Coordinates display */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="absolute bottom-4 right-4 glass-panel px-3 py-1.5 z-10"
      >
        <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground">
          <Navigation className="w-3 h-3" />
          <span>37.7749°N, 122.4194°W</span>
        </div>
      </motion.div>
    </div>
  );
}
