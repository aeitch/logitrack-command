import { useEffect, useState, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { motion } from 'framer-motion';

interface Vehicle {
  id: string;
  lat: number;
  lng: number;
  speed: number;
  status: 'active' | 'idle' | 'alert';
  driver: string;
  route: string;
}

const createVehicleIcon = (status: string) => {
  const color = status === 'active' ? '#14B8A6' : status === 'alert' ? '#EF4444' : '#6B7280';
  return L.divIcon({
    className: 'custom-vehicle-marker',
    html: `
      <div style="
        width: 16px;
        height: 16px;
        background: ${color};
        border: 2px solid ${status === 'active' ? '#2DD4BF' : status === 'alert' ? '#F87171' : '#9CA3AF'};
        border-radius: 50%;
        box-shadow: 0 0 12px ${color}80;
      "></div>
    `,
    iconSize: [16, 16],
    iconAnchor: [8, 8],
  });
};

const generateVehicles = (count: number): Vehicle[] => {
  const cities = [
    { name: 'San Francisco Bay', center: [37.7749, -122.4194], radius: 0.3 },
    { name: 'Los Angeles', center: [34.0522, -118.2437], radius: 0.4 },
    { name: 'Seattle', center: [47.6062, -122.3321], radius: 0.25 },
    { name: 'Denver', center: [39.7392, -104.9903], radius: 0.3 },
    { name: 'Chicago', center: [41.8781, -87.6298], radius: 0.35 },
  ];

  return Array.from({ length: count }, (_, i) => {
    const city = cities[Math.floor(Math.random() * cities.length)];
    const angle = Math.random() * Math.PI * 2;
    const distance = Math.random() * city.radius;
    
    return {
      id: `VH-${String(i + 1).padStart(4, '0')}`,
      lat: city.center[0] + Math.cos(angle) * distance,
      lng: city.center[1] + Math.sin(angle) * distance,
      speed: Math.floor(Math.random() * 65) + 15,
      status: Math.random() > 0.9 ? 'alert' : Math.random() > 0.15 ? 'active' : 'idle',
      driver: `Driver ${i + 1}`,
      route: `Route ${Math.floor(Math.random() * 50) + 1}`,
    };
  });
};

const optimizedRoute: [number, number][] = [
  [37.7749, -122.4194],
  [37.7849, -122.4094],
  [37.7949, -122.3994],
  [37.8049, -122.3894],
  [37.8149, -122.3794],
];

const oldRoute: [number, number][] = [
  [37.7749, -122.4194],
  [37.7649, -122.4294],
  [37.7549, -122.4094],
  [37.7649, -122.3894],
  [37.7849, -122.3794],
  [37.8149, -122.3794],
];

function MapUpdater({ vehicles }: { vehicles: Vehicle[] }) {
  const map = useMap();
  
  useEffect(() => {
    if (vehicles.length > 0) {
      const bounds = L.latLngBounds(vehicles.map(v => [v.lat, v.lng]));
      map.fitBounds(bounds, { padding: [50, 50] });
    }
  }, []);

  return null;
}

export function FleetMap() {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);
  const intervalRef = useRef<NodeJS.Timeout>();

  useEffect(() => {
    setVehicles(generateVehicles(150));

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

  return (
    <div className="relative h-full w-full rounded-xl overflow-hidden border border-border/50">
      <MapContainer
        center={[39.8283, -98.5795]}
        zoom={4}
        className="h-full w-full"
        zoomControl={false}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        />
        
        <MapUpdater vehicles={vehicles} />

        <Polyline
          positions={oldRoute}
          pathOptions={{ color: '#EF4444', weight: 3, opacity: 0.6, dashArray: '10, 10' }}
        />
        <Polyline
          positions={optimizedRoute}
          pathOptions={{ color: '#14B8A6', weight: 4, opacity: 0.9 }}
        />

        {vehicles.map(vehicle => (
          <Marker
            key={vehicle.id}
            position={[vehicle.lat, vehicle.lng]}
            icon={createVehicleIcon(vehicle.status)}
            eventHandlers={{
              click: () => setSelectedVehicle(vehicle),
            }}
          >
            <Popup className="custom-popup">
              <div className="bg-card p-3 rounded-lg min-w-[200px]">
                <div className="font-semibold text-foreground">{vehicle.id}</div>
                <div className="text-sm text-muted-foreground mt-1">
                  <div>Driver: {vehicle.driver}</div>
                  <div>Speed: {vehicle.speed} mph</div>
                  <div>Route: {vehicle.route}</div>
                  <div className="mt-2">
                    <span className={`status-badge ${vehicle.status === 'active' ? 'status-active' : vehicle.status === 'alert' ? 'bg-destructive/20 text-destructive' : 'status-idle'}`}>
                      {vehicle.status}
                    </span>
                  </div>
                </div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>

      {/* Route Legend */}
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="absolute top-4 left-4 glass-panel p-4 z-[1000]"
      >
        <h4 className="text-sm font-semibold text-foreground mb-3">Intelligent Route Suggestions</h4>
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

      {/* Active Vehicles Counter */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="absolute bottom-4 left-4 glass-panel px-4 py-2 z-[1000]"
      >
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
          <span className="text-sm font-medium">{vehicles.filter(v => v.status === 'active').length} Active Vehicles</span>
        </div>
      </motion.div>
    </div>
  );
}
