import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ChevronUp, ChevronDown, Filter, Download } from 'lucide-react';

interface DriverData {
  driverId: string;
  vehicle: string;
  route: string;
  status: 'Completed' | 'In Progress' | 'Delayed';
  efficiency: number;
  eta?: string;
}

const generateDriverData = (): DriverData[] => [
  { driverId: 'D000001', vehicle: 'ASVH/V171', route: 'Route 1 - Route Irvana', status: 'Completed', efficiency: 68 },
  { driverId: 'D000002', vehicle: 'ASVA/V372', route: 'Route 1 - Seattelian City', status: 'Completed', efficiency: 70 },
  { driverId: 'D000003', vehicle: 'ASWV/W250', route: 'Route from Orlando - City Route', status: 'Completed', efficiency: 45 },
  { driverId: 'D000004', vehicle: 'BVHQ/T892', route: 'Interstate 95 Express', status: 'In Progress', efficiency: 82, eta: '14:32' },
  { driverId: 'D000005', vehicle: 'CVGT/R445', route: 'Pacific Coast Highway', status: 'In Progress', efficiency: 91, eta: '15:45' },
  { driverId: 'D000006', vehicle: 'DXMN/P673', route: 'Route 66 - Historic Trail', status: 'Delayed', efficiency: 34, eta: '18:20' },
  { driverId: 'D000007', vehicle: 'EWKL/S901', route: 'Mountain Pass Delivery', status: 'In Progress', efficiency: 78, eta: '16:10' },
  { driverId: 'D000008', vehicle: 'FZPQ/U234', route: 'Urban Core Circuit', status: 'Completed', efficiency: 95 },
];

export function FleetTable() {
  const [data, setData] = useState<DriverData[]>([]);
  const [sortField, setSortField] = useState<keyof DriverData>('efficiency');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('desc');

  useEffect(() => {
    setData(generateDriverData());
  }, []);

  const handleSort = (field: keyof DriverData) => {
    if (sortField === field) {
      setSortDirection(prev => prev === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('desc');
    }
  };

  const sortedData = [...data].sort((a, b) => {
    const aVal = a[sortField];
    const bVal = b[sortField];
    if (typeof aVal === 'number' && typeof bVal === 'number') {
      return sortDirection === 'asc' ? aVal - bVal : bVal - aVal;
    }
    return sortDirection === 'asc' 
      ? String(aVal).localeCompare(String(bVal))
      : String(bVal).localeCompare(String(aVal));
  });

  const getStatusStyles = (status: string) => {
    switch (status) {
      case 'Completed': return 'bg-success/20 text-success border-success/30';
      case 'In Progress': return 'bg-primary/20 text-primary border-primary/30';
      case 'Delayed': return 'bg-destructive/20 text-destructive border-destructive/30';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const getEfficiencyColor = (efficiency: number) => {
    if (efficiency >= 80) return 'text-success';
    if (efficiency >= 60) return 'text-primary';
    if (efficiency >= 40) return 'text-warning';
    return 'text-destructive';
  };

  const SortIcon = ({ field }: { field: keyof DriverData }) => {
    if (sortField !== field) return null;
    return sortDirection === 'asc' ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />;
  };

  return (
    <div className="glass-panel-dark overflow-hidden">
      <div className="p-4 border-b border-border/50 flex items-center justify-between">
        <div>
          <h3 className="font-semibold text-sm">Fleet Operations Overview</h3>
          <p className="text-xs text-muted-foreground mt-0.5">Real-time driver performance with SLA compliance tracking</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-lg bg-secondary/50 text-muted-foreground hover:text-foreground transition-colors">
            <Filter className="w-3 h-3" />
            Filter
          </button>
          <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-lg bg-primary/10 text-primary hover:bg-primary/20 transition-colors">
            <Download className="w-3 h-3" />
            Export
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border/30">
              <th 
                className="text-left py-3 px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider cursor-pointer hover:text-foreground transition-colors"
                onClick={() => handleSort('driverId')}
              >
                <div className="flex items-center gap-1">
                  Driver ID <SortIcon field="driverId" />
                </div>
              </th>
              <th className="text-left py-3 px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Vehicle
              </th>
              <th className="text-left py-3 px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Route
              </th>
              <th 
                className="text-left py-3 px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider cursor-pointer hover:text-foreground transition-colors"
                onClick={() => handleSort('status')}
              >
                <div className="flex items-center gap-1">
                  Status <SortIcon field="status" />
                </div>
              </th>
              <th 
                className="text-left py-3 px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider cursor-pointer hover:text-foreground transition-colors"
                onClick={() => handleSort('efficiency')}
              >
                <div className="flex items-center gap-1">
                  Efficiency <SortIcon field="efficiency" />
                </div>
              </th>
            </tr>
          </thead>
          <tbody>
            {sortedData.map((driver, index) => (
              <motion.tr 
                key={driver.driverId}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="border-b border-border/20 hover:bg-secondary/20 transition-colors"
              >
                <td className="py-3 px-4">
                  <span className="font-mono text-sm font-medium">{driver.driverId}</span>
                </td>
                <td className="py-3 px-4">
                  <span className="font-mono text-sm text-muted-foreground">{driver.vehicle}</span>
                </td>
                <td className="py-3 px-4">
                  <span className="text-sm text-muted-foreground">{driver.route}</span>
                </td>
                <td className="py-3 px-4">
                  <span className={`status-badge border ${getStatusStyles(driver.status)}`}>
                    {driver.status}
                  </span>
                  {driver.eta && (
                    <span className="ml-2 text-xs text-muted-foreground">ETA: {driver.eta}</span>
                  )}
                </td>
                <td className="py-3 px-4">
                  <div className="flex items-center gap-2">
                    <div className="w-16 h-1.5 bg-secondary rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${driver.efficiency}%` }}
                        transition={{ duration: 0.5, delay: index * 0.05 }}
                        className={`h-full rounded-full ${
                          driver.efficiency >= 80 ? 'bg-success' :
                          driver.efficiency >= 60 ? 'bg-primary' :
                          driver.efficiency >= 40 ? 'bg-warning' :
                          'bg-destructive'
                        }`}
                      />
                    </div>
                    <span className={`font-mono text-sm font-medium ${getEfficiencyColor(driver.efficiency)}`}>
                      {driver.efficiency}%
                    </span>
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
