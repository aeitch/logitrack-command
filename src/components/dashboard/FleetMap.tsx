import { useEffect, useState, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Navigation, Route, Truck } from 'lucide-react';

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
  const containerRef = useRef<HTMLDivElement>(null);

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

  const drawMap = useCallback(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = container.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    canvas.style.width = `${rect.width}px`;
    canvas.style.height = `${rect.height}px`;
    ctx.scale(dpr, dpr);

    const width = rect.width;
    const height = rect.height;

    // Clear canvas with dark background
    ctx.fillStyle = '#0A1628';
    ctx.fillRect(0, 0, width, height);

    // Draw grid
    ctx.strokeStyle = '#1a2d4a';
    ctx.lineWidth = 0.5;
    for (let i = 0; i < width; i += 50) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, height);
      ctx.stroke();
    }
    for (let i = 0; i < height; i += 50) {
      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(width, i);
      ctx.stroke();
    }

    // Draw optimized route (green solid)
    ctx.strokeStyle = '#14B8A6';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(width * 0.15, height * 0.35);
    ctx.bezierCurveTo(
      width * 0.3, height * 0.2,
      width * 0.5, height * 0.3,
      width * 0.7, height * 0.25
    );
    ctx.bezierCurveTo(
      width * 0.8, height * 0.22,
      width * 0.85, height * 0.3,
      width * 0.9, height * 0.35
    );
    ctx.stroke();

    // Draw old route (red dashed)
    ctx.strokeStyle = '#EF4444';
    ctx.lineWidth = 2;
    ctx.setLineDash([8, 4]);
    ctx.beginPath();
    ctx.moveTo(width * 0.15, height * 0.35);
    ctx.bezierCurveTo(
      width * 0.25, height * 0.55,
      width * 0.45, height * 0.7,
      width * 0.6, height * 0.55
    );
    ctx.bezierCurveTo(
      width * 0.75, height * 0.4,
      width * 0.85, height * 0.45,
      width * 0.9, height * 0.35
    );
    ctx.stroke();
    ctx.setLineDash([]);

    // Draw vehicles
    vehicles.forEach(v => {
      const x = ((v.lng + 122.6) / 0.5) * width;
      const y = ((37.95 - v.lat) / 0.5) * height;
      
      if (x >= 0 && x <= width && y >= 0 && y <= height) {
        // Outer glow
        ctx.beginPath();
        ctx.arc(x, y, 6, 0, Math.PI * 2);
        ctx.fillStyle = v.status === 'active' 
          ? 'rgba(20, 184, 166, 0.3)' 
          : v.status === 'alert' 
            ? 'rgba(239, 68, 68, 0.3)' 
            : 'rgba(107, 114, 128, 0.3)';
        ctx.fill();
        
        // Inner dot
        ctx.beginPath();
        ctx.arc(x, y, 3, 0, Math.PI * 2);
        ctx.fillStyle = v.status === 'active' 
          ? '#14B8A6' 
          : v.status === 'alert' 
            ? '#EF4444' 
            : '#6B7280';
        ctx.fill();
      }
    });
  }, [vehicles]);

  useEffect(() => {
    drawMap();
    
    const handleResize = () => drawMap();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [drawMap]);

  const activeCount = vehicles.filter(v => v.status === 'active').length;
  const alertCount = vehicles.filter(v => v.status === 'alert').length;

  return (
    <div 
      ref={containerRef}
      className="relative h-full w-full rounded-xl overflow-hidden border border-border/50 bg-[#0A1628]"
    >
      <canvas 
        ref={canvasRef}
        className="absolute inset-0"
      />

      {/* Route Legend - Top Left */}
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="absolute top-3 left-3 glass-panel p-3 z-10 max-w-[200px]"
      >
        <h4 className="text-xs font-semibold text-foreground mb-2 flex items-center gap-1.5">
          <Route className="w-3.5 h-3.5 text-primary" />
          Intelligent Route Suggestions
        </h4>
        <div className="space-y-1.5 text-[10px]">
          <div className="flex items-center gap-2">
            <div className="w-4 h-[2px] bg-destructive" style={{ borderStyle: 'dashed' }}></div>
            <span className="text-muted-foreground">Old Route</span>
            <span className="text-destructive font-mono ml-auto">1h 45m</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-[2px] bg-primary"></div>
            <span className="text-muted-foreground">Optimized Route</span>
            <span className="text-primary font-mono ml-auto">1h 10m</span>
          </div>
        </div>
        <div className="mt-2 pt-2 border-t border-border">
          <div className="flex items-center justify-between text-[10px]">
            <span className="text-muted-foreground">Time Saved:</span>
            <span className="text-success font-bold font-mono">35m</span>
          </div>
        </div>
      </motion.div>

      {/* Stats Panel - Top Right */}
      <motion.div 
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="absolute top-3 right-3 glass-panel p-3 z-10"
      >
        <div className="grid grid-cols-2 gap-3">
          <div className="text-center">
            <div className="flex items-center justify-center gap-1 mb-0.5">
              <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              <span className="text-[10px] text-muted-foreground">Active</span>
            </div>
            <span className="text-lg font-bold font-mono text-primary">{activeCount}</span>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center gap-1 mb-0.5">
              <div className="w-1.5 h-1.5 rounded-full bg-destructive animate-pulse" />
              <span className="text-[10px] text-muted-foreground">Alerts</span>
            </div>
            <span className="text-lg font-bold font-mono text-destructive">{alertCount}</span>
          </div>
        </div>
      </motion.div>

      {/* Active Vehicles Counter - Bottom Left */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="absolute bottom-3 left-3 glass-panel px-3 py-2 z-10"
      >
        <div className="flex items-center gap-2">
          <Truck className="w-3.5 h-3.5 text-primary" />
          <span className="text-xs font-medium">{vehicles.length} Total Vehicles Tracked</span>
        </div>
      </motion.div>

      {/* Coordinates display - Bottom Right */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="absolute bottom-3 right-3 glass-panel px-2.5 py-1.5 z-10"
      >
        <div className="flex items-center gap-1.5 text-[10px] font-mono text-muted-foreground">
          <Navigation className="w-3 h-3" />
          <span>37.7749°N, 122.4194°W</span>
        </div>
      </motion.div>
    </div>
  );
}
