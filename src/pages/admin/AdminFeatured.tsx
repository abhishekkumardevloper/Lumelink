import { motion } from "framer-motion";
import { Star, Plus, GripVertical, Trash2, Eye } from "lucide-react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { useState } from "react";
import { toast } from "sonner";

const mockFeatured = [
  { id: "f1", name: "Priya Sharma", category: "Photographer", city: "Mumbai", active: true, views: "12.4K", position: 1 },
  { id: "f2", name: "Vikram Singh", category: "Videographer", city: "Jaipur", active: true, views: "9.8K", position: 2 },
  { id: "f3", name: "Sneha Reddy", category: "Model", city: "Bangalore", active: true, views: "8.2K", position: 3 },
  { id: "f4", name: "Meera Nair", category: "Stylist", city: "Chennai", active: false, views: "5.1K", position: 4 },
  { id: "f5", name: "Ananya Patel", category: "Makeup Artist", city: "Mumbai", active: true, views: "7.6K", position: 5 },
];

export default function AdminFeatured() {
  const [items, setItems] = useState(mockFeatured);

  const toggleActive = (id: string) => {
    setItems((prev) => prev.map((item) => item.id === id ? { ...item, active: !item.active } : item));
    toast.success("Featured listing updated");
  };

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
    toast.success("Removed from featured");
  };

  return (
    <AdminLayout>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="font-heading text-2xl md:text-3xl font-bold">Featured Listings</h1>
            <p className="text-muted-foreground text-sm">Manage homepage and search featured creators</p>
          </div>
          <Button className="gap-2"><Plus className="h-4 w-4" />Add Featured</Button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {[
            { label: "Total Featured", value: items.length },
            { label: "Active", value: items.filter((i) => i.active).length },
            { label: "Total Views", value: "43.1K" },
            { label: "Avg. Click Rate", value: "8.2%" },
          ].map((s) => (
            <div key={s.label} className="bg-card rounded-2xl p-5 shadow-sm border border-border">
              <p className="font-heading text-2xl font-bold">{s.value}</p>
              <p className="text-sm text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="bg-card rounded-2xl shadow-sm border border-border">
          <div className="p-5 border-b border-border flex items-center justify-between">
            <h3 className="font-heading font-semibold">Featured Creators</h3>
            <p className="text-xs text-muted-foreground">Drag to reorder</p>
          </div>
          <div className="divide-y divide-border">
            {items.map((item) => (
              <div key={item.id} className="flex items-center gap-4 p-4 hover:bg-muted/30 transition-colors">
                <GripVertical className="h-4 w-4 text-muted-foreground cursor-grab shrink-0" />
                <span className="text-sm font-bold text-muted-foreground w-6">#{item.position}</span>
                <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-sm font-bold text-primary shrink-0">
                  {item.name.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm">{item.name}</p>
                  <p className="text-xs text-muted-foreground">{item.category} · {item.city}</p>
                </div>
                <div className="hidden md:block text-right">
                  <p className="text-sm font-medium">{item.views}</p>
                  <p className="text-xs text-muted-foreground">views</p>
                </div>
                <div className="flex items-center gap-3">
                  <Switch checked={item.active} onCheckedChange={() => toggleActive(item.id)} />
                  <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => removeItem(item.id)}>
                    <Trash2 className="h-4 w-4 text-muted-foreground" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </AdminLayout>
  );
}
