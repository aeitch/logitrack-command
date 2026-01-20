import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, Zap, MapPin, Clock, Gauge, TrendingDown } from 'lucide-react';

interface TrackingEvent {
  id: string;
  vehicleId: string;
  type: 'location' | 'speed' | 'alert' | 'idle';
  message: string;
  timestamp: Date;
  severity: 'info' | 'warning' | 'critical';
}

const eventTypes = [
  { type: 'location', messages: ['Entered geofence zone A-12', 'Exited highway I-95', 'Approaching destination'], severity: 'info' },
  { type: 'speed', messages: ['Speed reduced to 45 mph', 'Optimal cruising speed achieved', 'Speed limit compliance confirmed'], severity: 'info' },
  { type: 'alert', messages: ['Hard braking detected', 'Sudden acceleration event', 'Lane departure warning'], severity: 'warning' },
  { type: 'idle', messages: ['Vehicle idling for 5+ minutes', 'Extended stop detected', 'Engine idle timeout warning'], severity: 'critical' },
];

const generateEvent = (): TrackingEvent => {
  const eventType = eventTypes[Math.floor(Math.random() * eventTypes.length)];
  return {
    id: Math.random().toString(36).substr(2, 9),
    vehicleId: `VH-${String(Math.floor(Math.random() * 9999) + 1).padStart(4, '0')}`,
    type: eventType.type as TrackingEvent['type'],
    message: eventType.messages[Math.floor(Math.random() * eventType.messages.length)],
    timestamp: new Date(),
    severity: eventType.severity as TrackingEvent['severity'],
  };
};

export function LiveTrackingPanel() {
  const [events, setEvents] = useState<TrackingEvent[]>([]);
  const [isConnected, setIsConnected] = useState(true);

  useEffect(() => {
    // Initial events
    setEvents(Array.from({ length: 5 }, generateEvent));

    // Simulate WebSocket updates
    const interval = setInterval(() => {
      setEvents(prev => {
        const newEvents = [generateEvent(), ...prev.slice(0, 9)];
        return newEvents;
      });
    }, 3000);

    // Simulate connection status
    const connectionCheck = setInterval(() => {
      setIsConnected(Math.random() > 0.05);
    }, 10000);

    return () => {
      clearInterval(interval);
      clearInterval(connectionCheck);
    };
  }, []);

  const getEventIcon = (type: string) => {
    switch (type) {
      case 'location': return MapPin;
      case 'speed': return Gauge;
      case 'alert': return AlertTriangle;
      case 'idle': return TrendingDown;
      default: return Zap;
    }
  };

  const getSeverityStyles = (severity: string) => {
    switch (severity) {
      case 'critical': return 'border-l-destructive bg-destructive/5';
      case 'warning': return 'border-l-warning bg-warning/5';
      default: return 'border-l-primary bg-primary/5';
    }
  };

  return (
    <div className="glass-panel-dark h-full flex flex-col">
      <div className="p-4 border-b border-border/50">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-sm">Live Tracking Feed</h3>
          <div className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-success animate-pulse' : 'bg-destructive'}`}></div>
            <span className="text-xs text-muted-foreground">
              {isConnected ? 'WebSocket Active' : 'Reconnecting...'}
            </span>
          </div>
        </div>
        <p className="text-xs text-muted-foreground mt-1">Real-time vehicle telemetry with &lt;50ms latency</p>
      </div>

      <div className="flex-1 overflow-y-auto scrollbar-thin p-2 space-y-2">
        <AnimatePresence mode="popLayout">
          {events.map((event) => {
            const Icon = getEventIcon(event.type);
            return (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, x: 20, height: 0 }}
                animate={{ opacity: 1, x: 0, height: 'auto' }}
                exit={{ opacity: 0, x: -20, height: 0 }}
                transition={{ duration: 0.3 }}
                className={`p-3 rounded-lg border-l-2 ${getSeverityStyles(event.severity)}`}
              >
                <div className="flex items-start gap-3">
                  <div className={`p-1.5 rounded ${
                    event.severity === 'critical' ? 'bg-destructive/20 text-destructive' :
                    event.severity === 'warning' ? 'bg-warning/20 text-warning' :
                    'bg-primary/20 text-primary'
                  }`}>
                    <Icon className="w-3.5 h-3.5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-mono font-semibold text-foreground">{event.vehicleId}</span>
                      <div className="flex items-center gap-1 text-muted-foreground">
                        <Clock className="w-3 h-3" />
                        <span className="text-[10px] font-mono">
                          {event.timestamp.toLocaleTimeString('en-US', { hour12: false })}
                        </span>
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1 truncate">{event.message}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      <div className="p-3 border-t border-border/50 bg-secondary/20">
        <div className="grid grid-cols-3 gap-2 text-center">
          <div>
            <p className="text-lg font-bold font-mono text-primary">847</p>
            <p className="text-[10px] text-muted-foreground uppercase">Events/min</p>
          </div>
          <div>
            <p className="text-lg font-bold font-mono text-warning">23</p>
            <p className="text-[10px] text-muted-foreground uppercase">Alerts</p>
          </div>
          <div>
            <p className="text-lg font-bold font-mono text-success">99.8%</p>
            <p className="text-[10px] text-muted-foreground uppercase">Uptime</p>
          </div>
        </div>
      </div>
    </div>
  );
}
