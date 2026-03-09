import { motion } from "framer-motion";
import { Search, MoreHorizontal, Shield, Ban, Eye, Mail } from "lucide-react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { useState } from "react";

const mockUsers = [
  { id: "1", name: "Priya Sharma", email: "priya@example.com", type: "creator", city: "Mumbai", status: "active", verified: true, joined: "Jan 15, 2023" },
  { id: "2", name: "Arjun Kapoor", email: "arjun@example.com", type: "creator", city: "Delhi", status: "active", verified: true, joined: "Mar 10, 2023" },
  { id: "3", name: "Sneha Reddy", email: "sneha@example.com", type: "creator", city: "Bangalore", status: "active", verified: true, joined: "Aug 20, 2022" },
  { id: "4", name: "Raj Patel", email: "raj@example.com", type: "client", city: "Ahmedabad", status: "active", verified: false, joined: "Nov 5, 2023" },
  { id: "5", name: "Meera Nair", email: "meera@example.com", type: "creator", city: "Chennai", status: "suspended", verified: true, joined: "Jan 10, 2022" },
  { id: "6", name: "Vikram Singh", email: "vikram@example.com", type: "creator", city: "Jaipur", status: "active", verified: true, joined: "May 12, 2021" },
  { id: "7", name: "Anita Desai", email: "anita@example.com", type: "client", city: "Pune", status: "active", verified: false, joined: "Jul 22, 2023" },
  { id: "8", name: "Karan Malhotra", email: "karan@example.com", type: "creator", city: "Kolkata", status: "active", verified: true, joined: "Sep 5, 2020" },
];

export default function AdminUsers() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | "creator" | "client">("all");

  const filtered = mockUsers.filter((u) => {
    const matchSearch = u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === "all" || u.type === filter;
    return matchSearch && matchFilter;
  });

  return (
    <AdminLayout>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="font-heading text-2xl md:text-3xl font-bold">User Management</h1>
            <p className="text-muted-foreground text-sm">Manage all platform users</p>
          </div>
          <div className="flex gap-2">
            {(["all", "creator", "client"] as const).map((f) => (
              <Button key={f} variant={filter === f ? "default" : "outline"} size="sm" onClick={() => setFilter(f)} className="capitalize">
                {f === "all" ? "All Users" : f + "s"}
              </Button>
            ))}
          </div>
        </div>

        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search by name or email..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
        </div>

        <div className="bg-card rounded-2xl shadow-sm border border-border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-muted/50">
                  <th className="text-left text-xs font-medium text-muted-foreground p-4">User</th>
                  <th className="text-left text-xs font-medium text-muted-foreground p-4 hidden md:table-cell">Type</th>
                  <th className="text-left text-xs font-medium text-muted-foreground p-4 hidden lg:table-cell">City</th>
                  <th className="text-left text-xs font-medium text-muted-foreground p-4">Status</th>
                  <th className="text-left text-xs font-medium text-muted-foreground p-4 hidden lg:table-cell">Joined</th>
                  <th className="text-right text-xs font-medium text-muted-foreground p-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((user) => (
                  <tr key={user.id} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="h-9 w-9 rounded-full bg-primary/10 flex items-center justify-center text-sm font-bold text-primary">
                          {user.name.charAt(0)}
                        </div>
                        <div>
                          <p className="font-medium text-sm flex items-center gap-1">
                            {user.name}
                            {user.verified && <Shield className="h-3 w-3 text-secondary" />}
                          </p>
                          <p className="text-xs text-muted-foreground">{user.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4 hidden md:table-cell">
                      <Badge variant={user.type === "creator" ? "default" : "secondary"} className="text-xs capitalize">{user.type}</Badge>
                    </td>
                    <td className="p-4 text-sm text-muted-foreground hidden lg:table-cell">{user.city}</td>
                    <td className="p-4">
                      <Badge variant={user.status === "active" ? "outline" : "destructive"} className="text-xs capitalize">{user.status}</Badge>
                    </td>
                    <td className="p-4 text-sm text-muted-foreground hidden lg:table-cell">{user.joined}</td>
                    <td className="p-4 text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8"><MoreHorizontal className="h-4 w-4" /></Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem><Eye className="h-4 w-4 mr-2" />View Profile</DropdownMenuItem>
                          <DropdownMenuItem><Mail className="h-4 w-4 mr-2" />Send Email</DropdownMenuItem>
                          <DropdownMenuItem><Shield className="h-4 w-4 mr-2" />Verify</DropdownMenuItem>
                          <DropdownMenuItem className="text-destructive"><Ban className="h-4 w-4 mr-2" />Suspend</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </motion.div>
    </AdminLayout>
  );
}
