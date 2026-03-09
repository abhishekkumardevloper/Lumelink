import { motion } from "framer-motion";
import { BarChart3, TrendingUp, Users, DollarSign, Eye, Calendar, ArrowUpRight } from "lucide-react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const monthlyStats = [
  { month: "Jul", users: 8200, bookings: 234, revenue: 18.5 },
  { month: "Aug", users: 8800, bookings: 267, revenue: 19.2 },
  { month: "Sep", users: 9100, bookings: 289, revenue: 20.8 },
  { month: "Oct", users: 9600, bookings: 312, revenue: 21.5 },
  { month: "Nov", users: 10100, bookings: 345, revenue: 23.1 },
  { month: "Dec", users: 10432, bookings: 378, revenue: 24.5 },
];

const topCities = [
  { city: "Mumbai", creators: 892, bookings: 1234, revenue: "₹8.2L" },
  { city: "Delhi", creators: 756, bookings: 987, revenue: "₹6.4L" },
  { city: "Bangalore", creators: 634, bookings: 856, revenue: "₹5.8L" },
  { city: "Chennai", creators: 445, bookings: 623, revenue: "₹4.1L" },
  { city: "Kolkata", creators: 389, bookings: 534, revenue: "₹3.5L" },
];

const topCategories = [
  { category: "Photographer", percentage: 32, creators: 1030 },
  { category: "Influencer", percentage: 24, creators: 772 },
  { category: "Videographer", percentage: 16, creators: 515 },
  { category: "Model", percentage: 12, creators: 386 },
  { category: "Makeup Artist", percentage: 9, creators: 290 },
  { category: "Stylist", percentage: 4, creators: 129 },
  { category: "Content Creator", percentage: 3, creators: 96 },
];

export default function AdminReports() {
  const latest = monthlyStats[monthlyStats.length - 1];
  const maxBookings = Math.max(...monthlyStats.map((s) => s.bookings));

  return (
    <AdminLayout>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-heading text-2xl md:text-3xl font-bold mb-1">Analytics & Reports</h1>
        <p className="text-muted-foreground text-sm mb-6">Platform performance metrics and insights</p>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Total Users", value: latest.users.toLocaleString(), icon: Users, change: "+3.2%", color: "text-primary" },
            { label: "Monthly Bookings", value: latest.bookings, icon: Calendar, change: "+9.6%", color: "text-secondary" },
            { label: "Revenue (GMV)", value: `₹${latest.revenue}L`, icon: DollarSign, change: "+6.1%", color: "text-green-500" },
            { label: "Platform Views", value: "145K", icon: Eye, change: "+18%", color: "text-primary" },
          ].map((s) => (
            <div key={s.label} className="bg-card rounded-2xl p-5 shadow-sm border border-border">
              <div className="flex items-center justify-between mb-3">
                <s.icon className={`h-5 w-5 ${s.color}`} />
                <span className="text-xs text-secondary flex items-center gap-0.5"><ArrowUpRight className="h-3 w-3" />{s.change}</span>
              </div>
              <p className="font-heading text-2xl font-bold">{s.value}</p>
              <p className="text-sm text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>

        <Tabs defaultValue="growth">
          <TabsList className="mb-4">
            <TabsTrigger value="growth">Growth</TabsTrigger>
            <TabsTrigger value="cities">Cities</TabsTrigger>
            <TabsTrigger value="categories">Categories</TabsTrigger>
          </TabsList>

          <TabsContent value="growth">
            <div className="bg-card rounded-2xl p-6 shadow-sm border border-border">
              <h3 className="font-heading font-semibold mb-6">Monthly Bookings Trend</h3>
              <div className="flex items-end gap-3 h-48">
                {monthlyStats.map((s) => (
                  <div key={s.month} className="flex-1 flex flex-col items-center gap-2">
                    <span className="text-xs font-medium">{s.bookings}</span>
                    <div
                      className="w-full rounded-t-lg bg-gradient-to-t from-primary to-primary/60 transition-all"
                      style={{ height: `${(s.bookings / maxBookings) * 100}%` }}
                    />
                    <span className="text-xs text-muted-foreground">{s.month}</span>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="cities">
            <div className="bg-card rounded-2xl shadow-sm border border-border overflow-hidden">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border bg-muted/50">
                    <th className="text-left text-xs font-medium text-muted-foreground p-4">City</th>
                    <th className="text-left text-xs font-medium text-muted-foreground p-4">Creators</th>
                    <th className="text-left text-xs font-medium text-muted-foreground p-4">Bookings</th>
                    <th className="text-left text-xs font-medium text-muted-foreground p-4">Revenue</th>
                  </tr>
                </thead>
                <tbody>
                  {topCities.map((city) => (
                    <tr key={city.city} className="border-b border-border last:border-0 hover:bg-muted/30">
                      <td className="p-4 font-medium text-sm">{city.city}</td>
                      <td className="p-4 text-sm text-muted-foreground">{city.creators}</td>
                      <td className="p-4 text-sm text-muted-foreground">{city.bookings}</td>
                      <td className="p-4 text-sm font-medium">{city.revenue}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </TabsContent>

          <TabsContent value="categories">
            <div className="bg-card rounded-2xl p-6 shadow-sm border border-border">
              <h3 className="font-heading font-semibold mb-4">Creator Distribution by Category</h3>
              <div className="space-y-4">
                {topCategories.map((cat) => (
                  <div key={cat.category}>
                    <div className="flex justify-between text-sm mb-1">
                      <span>{cat.category}</span>
                      <span className="text-muted-foreground">{cat.creators} creators ({cat.percentage}%)</span>
                    </div>
                    <div className="h-2.5 bg-muted rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-primary to-secondary rounded-full transition-all" style={{ width: `${cat.percentage}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </motion.div>
    </AdminLayout>
  );
}
