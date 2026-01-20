import { useState } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Receipt, Calendar, ArrowUpRight, DollarSign } from 'lucide-react';

interface Invoice {
  id: string;
  client: string;
  amount: number;
  status: 'paid' | 'pending' | 'overdue';
  date: string;
  routes: number;
}

const invoices: Invoice[] = [
  { id: 'INV-2024-0892', client: 'Acme Logistics', amount: 12450.00, status: 'paid', date: '2024-01-15', routes: 234 },
  { id: 'INV-2024-0891', client: 'Swift Carriers', amount: 8320.50, status: 'pending', date: '2024-01-14', routes: 156 },
  { id: 'INV-2024-0890', client: 'Pacific Freight', amount: 15780.00, status: 'paid', date: '2024-01-13', routes: 312 },
];

export function BillingModule() {
  const [activeTab, setActiveTab] = useState<'overview' | 'invoices'>('overview');

  const getStatusStyles = (status: string) => {
    switch (status) {
      case 'paid': return 'bg-success/20 text-success border-success/30';
      case 'pending': return 'bg-warning/20 text-warning border-warning/30';
      case 'overdue': return 'bg-destructive/20 text-destructive border-destructive/30';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <div className="glass-panel-dark p-4 h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold text-sm">Billing & Invoicing</h3>
        <div className="flex rounded-md bg-secondary/50 p-0.5">
          <button 
            onClick={() => setActiveTab('overview')}
            className={`px-2.5 py-1 text-[10px] rounded transition-colors ${activeTab === 'overview' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'}`}
          >
            Overview
          </button>
          <button 
            onClick={() => setActiveTab('invoices')}
            className={`px-2.5 py-1 text-[10px] rounded transition-colors ${activeTab === 'invoices' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'}`}
          >
            Invoices
          </button>
        </div>
      </div>

      {activeTab === 'overview' ? (
        <div className="flex-1 flex flex-col min-h-0">
          {/* Revenue Cards */}
          <div className="grid grid-cols-2 gap-2 mb-3">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="p-2.5 rounded-lg bg-gradient-to-br from-primary/20 to-primary/5 border border-primary/20"
            >
              <div className="flex items-center justify-between mb-1">
                <DollarSign className="w-4 h-4 text-primary" />
                <ArrowUpRight className="w-3 h-3 text-success" />
              </div>
              <p className="text-lg font-bold font-mono">$847.2K</p>
              <p className="text-[9px] text-muted-foreground uppercase">Monthly Revenue</p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
              className="p-2.5 rounded-lg bg-gradient-to-br from-accent/20 to-accent/5 border border-accent/20"
            >
              <div className="flex items-center justify-between mb-1">
                <Receipt className="w-4 h-4 text-accent" />
                <span className="text-[10px] text-success font-medium">+12%</span>
              </div>
              <p className="text-lg font-bold font-mono">1,247</p>
              <p className="text-[9px] text-muted-foreground uppercase">Active Subscriptions</p>
            </motion.div>
          </div>

          {/* Pricing Model */}
          <div className="flex-1 p-2.5 rounded-lg bg-secondary/30 border border-border/30 min-h-0">
            <div className="flex items-center gap-1.5 mb-2">
              <TrendingUp className="w-3.5 h-3.5 text-success" />
              <span className="text-[11px] font-semibold">Route-Based Pricing Model</span>
            </div>
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-[10px]">
                <span className="text-muted-foreground">Base rate per route</span>
                <span className="font-mono font-medium">$12.50</span>
              </div>
              <div className="flex items-center justify-between text-[10px]">
                <span className="text-muted-foreground">Premium optimization</span>
                <span className="font-mono font-medium">$4.25/route</span>
              </div>
              <div className="flex items-center justify-between text-[10px]">
                <span className="text-muted-foreground">Real-time tracking add-on</span>
                <span className="font-mono font-medium">$2.00/route</span>
              </div>
            </div>
          </div>

          {/* Automated Billing Status */}
          <div className="mt-3 p-2.5 rounded-lg bg-success/10 border border-success/20">
            <div className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-success" />
              <span className="text-[10px] font-semibold text-success">Automated Billing Active</span>
            </div>
            <p className="text-[9px] text-muted-foreground mt-0.5">Next billing cycle: Jan 30, 2024</p>
          </div>
        </div>
      ) : (
        <div className="flex-1 space-y-2 overflow-y-auto scrollbar-thin min-h-0">
          {invoices.map((invoice, index) => (
            <motion.div 
              key={invoice.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="p-2.5 rounded-lg bg-secondary/20 hover:bg-secondary/30 transition-colors"
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="font-mono text-[10px] font-medium">{invoice.id}</span>
                <span className={`status-badge border text-[9px] ${getStatusStyles(invoice.status)}`}>
                  {invoice.status}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium">{invoice.client}</p>
                  <p className="text-[9px] text-muted-foreground">{invoice.routes} routes • {invoice.date}</p>
                </div>
                <p className="font-mono font-bold text-sm text-foreground">${invoice.amount.toLocaleString()}</p>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
