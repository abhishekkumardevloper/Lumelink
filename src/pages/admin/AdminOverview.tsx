import { motion } from "framer-motion";
import { Users, ShieldCheck, Flag, BarChart3, TrendingUp, Eye, DollarSign, Calendar } from "lucide-react";
import { AdminLayout } from "@/components/admin/AdminLayout";

const stats = [
  { label: "Total Users", value: "10,432", icon: Users, change: "+124 this week", color: "text-primary" },
  { label: "Active Creators", value: "3,218", icon: TrendingUp, change: "+56 this month", color: "text-secondary" },
  { label: "Pending Verifications", value: "18", icon: ShieldCheck, change: "5 urgent", color: "text-yellow-500" },
  { label: "Reported Content", value: "7", icon: Flag, change: "3 new today", color: "text-destructive" },
  { label: "Total Bookings", value: "2,847", icon: Calendar, change: "+12% vs last week", color: "text-primary" },
  { label: "Platform Views", value: "145K", icon: Eye, change: "+18% this month", color: "text-secondary" },
  { label: "Revenue (GMV)", value: "₹24.5L", icon: DollarSign, change: "+22% this month", color: "text-green-500" },
  { label: "Avg. Rating", value: "4.7", icon: BarChart3, change: "Stable", color: "text-primary" },
];

const recentActivity = [
  { action: "New creator registered", detail: "Riya Mehta - Photographer, Mumbai", time: "2 min ago" },
  { action: "Booking completed", detail: "Vikram Singh → Client #4521", time: "15 min ago" },
  { action: "Review flagged", detail: "Suspicious review on Creator #892", time: "1 hour ago" },
  { action: "Verification approved", detail: "Sneha Reddy - Model, Bangalore", time: "2 hours ago" },
  { action: "Dispute opened", detail: "Booking #7823 - Payment issue", time: "3 hours ago" },
];

export default function AdminOverview() {
  return (
    <AdminLayout>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-heading text-2xl md:text-3xl font-bold mb-1">Dashboard Overview</h1>
        <p className="text-muted-foreground text-sm mb-6">Welcome back, Admin. Here's what's happening on Lumelink.</p>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="bg-card rounded-2xl p-5 shadow-sm border border-border hover:shadow-md transition-shadow"
            >
              <stat.icon className={`h-5 w-5 ${stat.color} mb-3`} />
              <p className="font-heading text-2xl font-bold">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
              <p className="text-xs text-secondary mt-1">{stat.change}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          <div className="bg-card rounded-2xl p-6 shadow-sm border border-border">
            <h3 className="font-heading font-semibold text-lg mb-4">Recent Activity</h3>
            <div className="space-y-3">
              {recentActivity.map((item, i) => (
                <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-muted/50">
                  <div className="h-2 w-2 rounded-full bg-primary mt-2 shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm">{item.action}</p>
                    <p className="text-xs text-muted-foreground truncate">{item.detail}</p>
                  </div>
                  <span className="text-xs text-muted-foreground whitespace-nowrap">{item.time}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-card rounded-2xl p-6 shadow-sm border border-border">
            <h3 className="font-heading font-semibold text-lg mb-4">Quick Actions</h3>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: "Review Verifications", desc: "18 pending", href: "/admin/verification" },
                { label: "Manage Reports", desc: "7 unresolved", href: "/admin/content" },
                { label: "Update Rankings", desc: "Last updated 2h ago", href: "/admin/rankings" },
                { label: "View Disputes", desc: "3 open cases", href: "/admin/disputes" },
              ].map((action) => (
                <a
                  key={action.label}
                  href={action.href}
                  className="p-4 rounded-xl bg-muted/50 hover:bg-muted transition-colors block"
                >
                  <p className="font-medium text-sm">{action.label}</p>
                  <p className="text-xs text-muted-foreground mt-1">{action.desc}</p>
                </a>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </AdminLayout>
  );
}
