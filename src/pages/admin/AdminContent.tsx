import { motion } from "framer-motion";
import { Flag, AlertTriangle, Eye, Trash2, CheckCircle, Image, MessageSquare } from "lucide-react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import { toast } from "sonner";

const mockReports = [
  { id: "r1", type: "Portfolio Image", reason: "Inappropriate content", reporter: "User #4521", reportedUser: "Creator #892", severity: "High", time: "1 hour ago" },
  { id: "r2", type: "Review", reason: "Fake reviews suspected", reporter: "User #3892", reportedUser: "Creator #445", severity: "Medium", time: "3 hours ago" },
  { id: "r3", type: "Profile", reason: "Profile impersonation", reporter: "User #5103", reportedUser: "Creator #667", severity: "High", time: "5 hours ago" },
  { id: "r4", type: "Message", reason: "Harassment / spam", reporter: "User #2211", reportedUser: "Creator #123", severity: "High", time: "6 hours ago" },
  { id: "r5", type: "Portfolio Image", reason: "Copyright infringement", reporter: "User #7890", reportedUser: "Creator #334", severity: "Medium", time: "1 day ago" },
  { id: "r6", type: "Bio Text", reason: "Misleading information", reporter: "User #4455", reportedUser: "Creator #556", severity: "Low", time: "2 days ago" },
];

const typeIcon: Record<string, typeof Flag> = {
  "Portfolio Image": Image,
  "Review": MessageSquare,
  "Profile": Flag,
  "Message": MessageSquare,
  "Bio Text": Flag,
};

export default function AdminContent() {
  const [reports, setReports] = useState(mockReports);

  const handleAction = (id: string, action: "dismiss" | "remove") => {
    setReports((prev) => prev.filter((r) => r.id !== id));
    toast.success(action === "remove" ? "Content removed" : "Report dismissed");
  };

  return (
    <AdminLayout>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-heading text-2xl md:text-3xl font-bold mb-1">Content Moderation</h1>
        <p className="text-muted-foreground text-sm mb-6">Review reported content and take action</p>

        <div className="grid grid-cols-3 gap-4 mb-6">
          {[
            { label: "Total Reports", value: reports.length, color: "text-primary" },
            { label: "High Severity", value: reports.filter((r) => r.severity === "High").length, color: "text-destructive" },
            { label: "Resolved Today", value: 14, color: "text-secondary" },
          ].map((s) => (
            <div key={s.label} className="bg-card rounded-2xl p-5 shadow-sm border border-border">
              <p className={`font-heading text-2xl font-bold ${s.color}`}>{s.value}</p>
              <p className="text-sm text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="space-y-3">
          {reports.map((report) => {
            const Icon = typeIcon[report.type] || Flag;
            return (
              <div key={report.id} className="bg-card rounded-2xl p-5 shadow-sm border border-border flex flex-col md:flex-row md:items-center gap-4">
                <div className="h-10 w-10 rounded-xl bg-muted flex items-center justify-center shrink-0">
                  <Icon className="h-5 w-5 text-muted-foreground" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="font-medium text-sm">{report.reason}</p>
                    <Badge variant={report.severity === "High" ? "destructive" : report.severity === "Medium" ? "default" : "secondary"} className="text-[10px]">
                      {report.severity}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {report.type} · Reported by {report.reporter} · Against {report.reportedUser} · {report.time}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm"><Eye className="h-4 w-4 mr-1" />View</Button>
                  <Button variant="outline" size="sm" onClick={() => handleAction(report.id, "dismiss")}>
                    <CheckCircle className="h-4 w-4 mr-1" />Dismiss
                  </Button>
                  <Button variant="destructive" size="sm" onClick={() => handleAction(report.id, "remove")}>
                    <Trash2 className="h-4 w-4 mr-1" />Remove
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      </motion.div>
    </AdminLayout>
  );
}
