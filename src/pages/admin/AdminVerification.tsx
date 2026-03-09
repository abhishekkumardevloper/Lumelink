import { motion } from "framer-motion";
import { CheckCircle, XCircle, Clock, Eye, FileText, ExternalLink } from "lucide-react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useState } from "react";
import { toast } from "sonner";

const mockQueue = [
  { id: "v1", name: "Riya Mehta", category: "Photographer", city: "Mumbai", submitted: "2 hours ago", documents: 3, avatar: "RM" },
  { id: "v2", name: "Amit Shah", category: "Videographer", city: "Delhi", submitted: "5 hours ago", documents: 2, avatar: "AS" },
  { id: "v3", name: "Kavya Nair", category: "Model", city: "Kochi", submitted: "1 day ago", documents: 4, avatar: "KN" },
  { id: "v4", name: "Deepak Joshi", category: "Content Creator", city: "Pune", submitted: "1 day ago", documents: 2, avatar: "DJ" },
  { id: "v5", name: "Sana Khan", category: "Makeup Artist", city: "Hyderabad", submitted: "2 days ago", documents: 3, avatar: "SK" },
];

const recentDecisions = [
  { name: "Sneha Reddy", decision: "Approved", by: "Admin", time: "2 hours ago" },
  { name: "Vikram Singh", decision: "Approved", by: "Admin", time: "3 hours ago" },
  { name: "Fake Account", decision: "Rejected", by: "Admin", time: "5 hours ago" },
];

export default function AdminVerification() {
  const [queue, setQueue] = useState(mockQueue);

  const handleAction = (id: string, action: "approve" | "reject") => {
    setQueue((prev) => prev.filter((item) => item.id !== id));
    toast.success(action === "approve" ? "Creator verified successfully" : "Verification rejected");
  };

  return (
    <AdminLayout>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-heading text-2xl md:text-3xl font-bold mb-1">Verification Queue</h1>
        <p className="text-muted-foreground text-sm mb-6">Review and approve creator verification requests</p>

        <div className="grid grid-cols-3 gap-4 mb-6">
          {[
            { label: "Pending", value: queue.length, icon: Clock, color: "text-yellow-500" },
            { label: "Approved Today", value: 12, icon: CheckCircle, color: "text-secondary" },
            { label: "Rejected Today", value: 3, icon: XCircle, color: "text-destructive" },
          ].map((s) => (
            <div key={s.label} className="bg-card rounded-2xl p-5 shadow-sm border border-border">
              <s.icon className={`h-5 w-5 ${s.color} mb-2`} />
              <p className="font-heading text-2xl font-bold">{s.value}</p>
              <p className="text-sm text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>

        <Tabs defaultValue="pending">
          <TabsList className="mb-4">
            <TabsTrigger value="pending">Pending ({queue.length})</TabsTrigger>
            <TabsTrigger value="recent">Recent Decisions</TabsTrigger>
          </TabsList>

          <TabsContent value="pending">
            <div className="space-y-4">
              {queue.map((item) => (
                <div key={item.id} className="bg-card rounded-2xl p-5 shadow-sm border border-border flex flex-col md:flex-row md:items-center gap-4">
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary shrink-0">
                    {item.avatar}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-heading font-semibold">{item.name}</p>
                    <p className="text-sm text-muted-foreground">{item.category} · {item.city}</p>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="text-xs text-muted-foreground flex items-center gap-1"><Clock className="h-3 w-3" />{item.submitted}</span>
                      <span className="text-xs text-muted-foreground flex items-center gap-1"><FileText className="h-3 w-3" />{item.documents} documents</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm"><Eye className="h-4 w-4 mr-1" />Review</Button>
                    <Button variant="default" size="sm" className="bg-secondary hover:bg-secondary/90" onClick={() => handleAction(item.id, "approve")}>
                      <CheckCircle className="h-4 w-4 mr-1" />Approve
                    </Button>
                    <Button variant="destructive" size="sm" onClick={() => handleAction(item.id, "reject")}>
                      <XCircle className="h-4 w-4 mr-1" />Reject
                    </Button>
                  </div>
                </div>
              ))}
              {queue.length === 0 && (
                <div className="text-center py-12 text-muted-foreground">
                  <CheckCircle className="h-12 w-12 mx-auto mb-3 text-secondary" />
                  <p className="font-medium">All caught up!</p>
                  <p className="text-sm">No pending verification requests.</p>
                </div>
              )}
            </div>
          </TabsContent>

          <TabsContent value="recent">
            <div className="bg-card rounded-2xl shadow-sm border border-border overflow-hidden">
              {recentDecisions.map((d, i) => (
                <div key={i} className="flex items-center justify-between p-4 border-b border-border last:border-0">
                  <div>
                    <p className="font-medium text-sm">{d.name}</p>
                    <p className="text-xs text-muted-foreground">By {d.by} · {d.time}</p>
                  </div>
                  <Badge variant={d.decision === "Approved" ? "default" : "destructive"} className="text-xs">{d.decision}</Badge>
                </div>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </motion.div>
    </AdminLayout>
  );
}
