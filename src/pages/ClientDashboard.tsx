import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Heart, MessageCircle, Calendar, Star, Search } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { mockCreators } from "@/data/mockData";
import { CreatorCard } from "@/components/shared/CreatorCard";

const ClientDashboard = () => (
  <div className="min-h-screen flex flex-col">
    <Header />
    <main className="flex-1">
      <div className="container py-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="font-heading text-3xl font-bold mb-2">My Dashboard</h1>
          <p className="text-muted-foreground mb-8">Manage your shortlist, bookings, and inquiries.</p>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {[
              { label: "Shortlisted", value: "5", icon: Heart, color: "text-primary" },
              { label: "Inquiries Sent", value: "3", icon: MessageCircle, color: "text-secondary" },
              { label: "Active Bookings", value: "2", icon: Calendar, color: "text-primary" },
              { label: "Reviews Given", value: "7", icon: Star, color: "text-yellow-500" },
            ].map(stat => (
              <div key={stat.label} className="bg-card rounded-2xl p-5 shadow-card">
                <stat.icon className={`h-5 w-5 ${stat.color} mb-3`} />
                <p className="font-heading text-2xl font-bold">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-heading text-xl font-semibold">Shortlisted Creators</h2>
              <Button variant="outline" size="sm" asChild><Link to="/search"><Search className="h-4 w-4 mr-2" />Find More</Link></Button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {mockCreators.slice(0, 3).map(creator => (
                <CreatorCard key={creator.id} creator={creator} variant="default" onView={(id) => window.location.href = `/creator/${id}`} isShortlisted />
              ))}
            </div>
          </div>

          <div className="bg-card rounded-2xl p-6 shadow-card">
            <h2 className="font-heading text-xl font-semibold mb-4">Recent Bookings</h2>
            <div className="space-y-3">
              {[
                { creator: "Priya Sharma", service: "Brand Photoshoot", date: "Mar 15, 2026", status: "Confirmed" },
                { creator: "Vikram Singh", service: "Wedding Film", date: "Apr 2, 2026", status: "Pending" },
              ].map((booking, i) => (
                <div key={i} className="flex items-center justify-between p-4 rounded-xl bg-muted">
                  <div>
                    <p className="font-medium text-sm">{booking.creator}</p>
                    <p className="text-xs text-muted-foreground">{booking.service} · {booking.date}</p>
                  </div>
                  <span className={`text-xs font-medium px-3 py-1 rounded-full ${booking.status === "Confirmed" ? "bg-secondary/10 text-secondary" : "bg-primary/10 text-primary"}`}>{booking.status}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </main>
    <Footer />
  </div>
);

export default ClientDashboard;
