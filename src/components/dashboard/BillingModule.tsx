import { useState } from 'react';
import { motion } from 'framer-motion';
import { CreditCard, TrendingUp, Receipt, Calendar, ArrowUpRight, DollarSign } from 'lucide-react';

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
  { id: 'INV-2024-0889', client: 'Metro Delivery', amount: 4560.25, status: 'overdue', date: '2024-01-10', routes: 89 },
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
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-sm">Billing & Invoicing</h3>
        <div className="flex rounded-lg bg-secondary/50 p-0.5">
          <button 
            onClick={() => setActiveTab('overview')}
            className={`px-3 py-1 text-xs rounded-md transition-colors ${activeTab === 'overview' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'}`}
          >
            Overview
          </button>
          <button 
            onClick={() => setActiveTab('invoices')}
            className={`px-3 py-1 text-xs rounded-md transition-colors ${activeTab === 'invoices' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'}`}
          >
            Invoices
          </button>
        </div>
      </div>

      {activeTab === 'overview' ? (
        <div className="space-y-4 flex-1">
          <div className="grid grid-cols-2 gap-3">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="p-3 rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 border border-primary/20"
            >
              <div className="flex items-center justify-between mb-2">
                <DollarSign className="w-5 h-5 text-primary" />
                <ArrowUpRight className="w-4 h-4 text-success" />
              </div>
              <p className="text-xl font-bold font-mono">$847.2K</p>
              <p className="text-[10px] text-muted-foreground uppercase">Monthly Revenue</p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
              className="p-3 rounded-xl bg-gradient-to-br from-accent/20 to-accent/5 border border-accent/20"
            >
              <div className="flex items-center justify-between mb-2">
                <Receipt className="w-5 h-5 text-accent" />
                <span className="text-xs text-success font-medium">+12%</span>
              </div>
              <p className="text-xl font-bold font-mono">1,247</p>
              <p className="text-[10px] text-muted-foreground uppercase">Active Subscriptions</p>
            </motion.div>
          </div>

          <div className="p-3 rounded-xl bg-secondary/30 border border-border/30">
            <div className="flex items-center gap-2 mb-3">
              <TrendingUp className="w-4 h-4 text-success" />
              <span className="text-xs font-semibold">Route-Based Pricing Model</span>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">Base rate per route</span>
                <span className="font-mono font-medium">$12.50</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">Premium optimization</span>
                <span className="font-mono font-medium">$4.25/route</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">Real-time tracking add-on</span>
                <span className="font-mono font-medium">$2.00/route</span>
              </div>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-success/10 border border-success/20">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-success" />
              <span className="text-xs font-semibold text-success">Automated Billing Active</span>
            </div>
            <p className="text-[10px] text-muted-foreground mt-1">Next billing cycle: Jan 30, 2024</p>
          </div>
        </div>
      ) : (
        <div className="space-y-2 flex-1 overflow-y-auto scrollbar-thin">
          {invoices.map((invoice, index) => (
            <motion.div 
              key={invoice.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="p-3 rounded-lg bg-secondary/20 hover:bg-secondary/30 transition-colors"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono text-xs font-medium">{invoice.id}</span>
                <span className={`status-badge border text-[10px] ${getStatusStyles(invoice.status)}`}>
                  {invoice.status}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">{invoice.client}</p>
                  <p className="text-[10px] text-muted-foreground">{invoice.routes} routes • {invoice.date}</p>
                </div>
                <p className="font-mono font-bold text-foreground">${invoice.amount.toLocaleString()}</p>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
