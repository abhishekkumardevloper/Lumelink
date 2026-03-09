import { motion } from "framer-motion";
import { AlertOctagon, Clock, CheckCircle, XCircle, MessageSquare, DollarSign } from "lucide-react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import { toast } from "sonner";

const mockDisputes = [
  { id: "d1", booking: "#7823", client: "Raj Patel", creator: "Ananya Patel", reason: "Payment not received after completion", amount: "₹25,000", status: "open", priority: "High", date: "2 hours ago" },
  { id: "d2", booking: "#7801", client: "Anita Desai", creator: "Arjun Kapoor", reason: "Service quality below expectations", amount: "₹50,000", status: "open", priority: "Medium", date: "1 day ago" },
  { id: "d3", booking: "#7756", client: "User #3321", creator: "Rahul Verma", reason: "Creator no-show at event", amount: "₹15,000", status: "open", priority: "High", date: "2 days ago" },
  { id: "d4", booking: "#7720", client: "User #2890", creator: "Karan Malhotra", reason: "Late delivery of photos", amount: "₹35,000", status: "investigating", priority: "Low", date: "3 days ago" },
];

const resolvedDisputes = [
  { booking: "#7690", resolution: "Full refund to client", amount: "₹20,000", date: "4 days ago" },
  { booking: "#7655", resolution: "Partial refund (50%)", amount: "₹12,500", date: "5 days ago" },
  { booking: "#7612", resolution: "Dismissed - no grounds", amount: "₹45,000", date: "1 week ago" },
];

export default function AdminDisputes() {
  const [disputes, setDisputes] = useState(mockDisputes);

  const resolve = (id: string) => {
    setDisputes((prev) => prev.filter((d) => d.id !== id));
    toast.success("Dispute resolved");
  };

  return (
    <AdminLayout>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-heading text-2xl md:text-3xl font-bold mb-1">Dispute Handling</h1>
        <p className="text-muted-foreground text-sm mb-6">Manage booking disputes and resolutions</p>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {[
            { label: "Open Disputes", value: disputes.length, icon: AlertOctagon, color: "text-destructive" },
            { label: "Investigating", value: disputes.filter((d) => d.status === "investigating").length, icon: Clock, color: "text-yellow-500" },
            { label: "Resolved This Week", value: 8, icon: CheckCircle, color: "text-secondary" },
            { label: "Total Amount", value: "₹1.25L", icon: DollarSign, color: "text-primary" },
          ].map((s) => (
            <div key={s.label} className="bg-card rounded-2xl p-5 shadow-sm border border-border">
              <s.icon className={`h-5 w-5 ${s.color} mb-2`} />
              <p className="font-heading text-2xl font-bold">{s.value}</p>
              <p className="text-sm text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="space-y-4 mb-8">
          <h3 className="font-heading font-semibold text-lg">Active Disputes</h3>
          {disputes.map((d) => (
            <div key={d.id} className="bg-card rounded-2xl p-5 shadow-sm border border-border">
              <div className="flex flex-col md:flex-row md:items-center gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="font-heading font-semibold">Booking {d.booking}</p>
                    <Badge variant={d.priority === "High" ? "destructive" : d.priority === "Medium" ? "default" : "secondary"} className="text-[10px]">
                      {d.priority}
                    </Badge>
                    <Badge variant="outline" className="text-[10px] capitalize">{d.status}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-1">{d.reason}</p>
                  <p className="text-xs text-muted-foreground">
                    {d.client} vs {d.creator} · Amount: {d.amount} · {d.date}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm"><MessageSquare className="h-4 w-4 mr-1" />Message</Button>
                  <Button variant="default" size="sm" className="bg-secondary hover:bg-secondary/90" onClick={() => resolve(d.id)}>
                    <CheckCircle className="h-4 w-4 mr-1" />Resolve
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div>
          <h3 className="font-heading font-semibold text-lg mb-4">Recently Resolved</h3>
          <div className="bg-card rounded-2xl shadow-sm border border-border divide-y divide-border">
            {resolvedDisputes.map((d, i) => (
              <div key={i} className="flex items-center justify-between p-4">
                <div>
                  <p className="font-medium text-sm">Booking {d.booking}</p>
                  <p className="text-xs text-muted-foreground">{d.resolution} · {d.date}</p>
                </div>
                <span className="text-sm font-medium">{d.amount}</span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </AdminLayout>
  );
}
