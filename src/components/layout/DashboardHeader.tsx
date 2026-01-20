import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Bell, Search, Building2, ChevronDown, Globe, Wifi, WifiOff } from 'lucide-react';

const tenants = [
  { id: '1', name: 'Acme Logistics', vehicles: 3200 },
  { id: '2', name: 'Swift Carriers', vehicles: 1850 },
  { id: '3', name: 'Pacific Freight', vehicles: 4500 },
  { id: '4', name: 'Metro Delivery', vehicles: 2450 },
];

export function DashboardHeader() {
  const [selectedTenant, setSelectedTenant] = useState(tenants[0]);
  const [showTenantDropdown, setShowTenantDropdown] = useState(false);
  const [isOnline, setIsOnline] = useState(true);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [notifications, setNotifications] = useState(7);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    const onlineCheck = setInterval(() => setIsOnline(Math.random() > 0.02), 5000);
    
    return () => {
      clearInterval(timer);
      clearInterval(onlineCheck);
    };
  }, []);

  return (
    <header className="h-16 border-b border-border bg-card/50 backdrop-blur-sm flex items-center justify-between px-6">
      {/* Left Section */}
      <div className="flex items-center gap-6">
        <div>
          <h1 className="text-lg font-bold">Global Logistics Command Center</h1>
          <p className="text-xs text-muted-foreground">Real-time fleet operations & analytics</p>
        </div>

        {/* Tenant Selector */}
        <div className="relative">
          <button
            onClick={() => setShowTenantDropdown(!showTenantDropdown)}
            className="flex items-center gap-2 px-3 py-2 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors"
          >
            <Building2 className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium">{selectedTenant.name}</span>
            <ChevronDown className={`w-4 h-4 text-muted-foreground transition-transform ${showTenantDropdown ? 'rotate-180' : ''}`} />
          </button>

          {showTenantDropdown && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="absolute top-full left-0 mt-2 w-64 bg-popover border border-border rounded-xl shadow-xl z-50 overflow-hidden"
            >
              <div className="p-2 border-b border-border">
                <p className="text-xs text-muted-foreground px-2">Multi-Tenant Portal</p>
                <p className="text-[10px] text-muted-foreground px-2">Data Isolation Enabled</p>
              </div>
              <div className="p-1">
                {tenants.map(tenant => (
                  <button
                    key={tenant.id}
                    onClick={() => {
                      setSelectedTenant(tenant);
                      setShowTenantDropdown(false);
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-left hover:bg-secondary/50 transition-colors ${
                      selectedTenant.id === tenant.id ? 'bg-primary/10 text-primary' : ''
                    }`}
                  >
                    <span className="text-sm font-medium">{tenant.name}</span>
                    <span className="text-xs text-muted-foreground">{tenant.vehicles.toLocaleString()} vehicles</span>
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-4">
        {/* Search */}
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input 
            type="text"
            placeholder="Search vehicles, routes..."
            className="w-64 pl-9 pr-4 py-2 text-sm bg-secondary/50 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
          />
        </div>

        {/* Status Indicators */}
        <div className="flex items-center gap-3 px-4 py-2 rounded-lg bg-secondary/30">
          <div className="flex items-center gap-2">
            {isOnline ? (
              <Wifi className="w-4 h-4 text-success" />
            ) : (
              <WifiOff className="w-4 h-4 text-destructive" />
            )}
            <span className={`text-xs font-medium ${isOnline ? 'text-success' : 'text-destructive'}`}>
              {isOnline ? 'Connected' : 'Offline'}
            </span>
          </div>
          <div className="w-px h-4 bg-border"></div>
          <div className="flex items-center gap-2">
            <Globe className="w-4 h-4 text-muted-foreground" />
            <span className="text-xs font-mono text-muted-foreground">
              {currentTime.toLocaleTimeString('en-US', { hour12: false })} UTC
            </span>
          </div>
        </div>

        {/* Notifications */}
        <button className="relative p-2 rounded-lg hover:bg-secondary/50 transition-colors">
          <Bell className="w-5 h-5 text-muted-foreground" />
          {notifications > 0 && (
            <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-destructive text-destructive-foreground text-[10px] font-bold rounded-full flex items-center justify-center">
              {notifications}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}
