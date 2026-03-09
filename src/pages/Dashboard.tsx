import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  BarChart3, Eye, MessageCircle, Calendar, TrendingUp, Star, 
  Camera, Settings, FileText, DollarSign, User, Plus, Edit3, 
  MapPin, Video, Image as ImageIcon, Heart, Play, Instagram, 
  Youtube, Globe, CheckCircle2, Clock, Zap
} from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";

// --- DUMMY DATA ---
const stats = [
  { label: "Total Views", value: "124.5K", change: "+18%", icon: Eye, color: "text-blue-500", bg: "bg-blue-500/10" },
  { label: "Active Leads", value: "34", change: "+12%", icon: Zap, color: "text-yellow-500", bg: "bg-yellow-500/10" },
  { label: "Booked Shoots", value: "12", change: "+4", icon: Calendar, color: "text-purple-500", bg: "bg-purple-500/10" },
  { label: "Total Earnings", value: "$8.4k", change: "+22%", icon: DollarSign, color: "text-green-500", bg: "bg-green-500/10" },
];

const portfolioItems = [
  { id: 1, type: "video", title: "Neon Nights Cinematic", category: "Commercial", views: "12k", likes: "842", image: "https://images.unsplash.com/photo-1604228322306-33d1d1528061?q=80&w=800&auto=format&fit=crop" },
  { id: 2, type: "photo", title: "Mumbai Streets", category: "Street", views: "5.2k", likes: "320", image: "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?q=80&w=800&auto=format&fit=crop" },
  { id: 3, type: "photo", title: "Royal Wedding", category: "Wedding", views: "45k", likes: "4.1k", image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=800&auto=format&fit=crop" },
  { id: 4, type: "video", title: "Tech Brand TVC", category: "Commercial", views: "89k", likes: "12k", image: "https://images.unsplash.com/photo-1536240478700-b869070f9279?q=80&w=800&auto=format&fit=crop" },
  { id: 5, type: "photo", title: "Fashion Editorial", category: "Portrait", views: "8.8k", likes: "650", image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=800&auto=format&fit=crop" },
  { id: 6, type: "video", title: "Travel Vlog: Bali", category: "Travel", views: "102k", likes: "15k", image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=800&auto=format&fit=crop" },
];

const sidebarLinks = [
  { id: "overview", label: "Overview", icon: BarChart3 },
  { id: "profile", label: "My Profile", icon: User },
  { id: "portfolio", label: "Portfolio Grid", icon: Camera },
  { id: "services", label: "Packages", icon: FileText },
  { id: "settings", label: "Settings", icon: Settings },
];

// --- TABS ---

const Overview = () => (
  <div className="space-y-8">
    {/* Welcome Banner */}
    <motion.div 
      initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
      className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-primary/90 to-primary p-8 text-primary-foreground shadow-lg"
    >
      <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl md:text-4xl font-black mb-2 tracking-tight">Welcome back, Alex! 🎬</h1>
          <p className="text-primary-foreground/80 max-w-md">Your creative portfolio is performing in the top 5% of creators this month. Keep up the amazing work.</p>
        </div>
        <Button size="lg" variant="secondary" className="whitespace-nowrap font-bold">
          <Plus className="mr-2 h-5 w-5" /> Upload New Work
        </Button>
      </div>
      {/* Decorative background blur */}
      <div className="absolute -right-10 -top-10 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
    </motion.div>

    {/* Stats Grid */}
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
      {stats.map((stat, idx) => (
        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.1 }}
          key={stat.label} 
          className="bg-card rounded-2xl p-6 border border-border/50 shadow-sm hover:shadow-md transition-all group"
        >
          <div className="flex items-center justify-between mb-4">
            <div className={`p-3 rounded-xl ${stat.bg} ${stat.color} group-hover:scale-110 transition-transform`}>
              <stat.icon className="h-6 w-6" />
            </div>
            <span className="text-xs font-bold text-green-600 bg-green-500/10 px-2.5 py-1 rounded-full">
              {stat.change}
            </span>
          </div>
          <p className="text-3xl font-black tracking-tight mb-1">{stat.value}</p>
          <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
        </motion.div>
      ))}
    </div>

    {/* Schedule & Analytics */}
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 bg-card rounded-2xl p-6 border border-border/50 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-bold text-xl">Audience Engagement</h3>
          <Button variant="outline" size="sm">Last 30 Days</Button>
        </div>
        <div className="h-[250px] w-full flex items-end justify-between gap-2 pt-10">
          {/* Dummy Bar Chart */}
          {[40, 70, 45, 90, 65, 85, 100].map((height, i) => (
            <div key={i} className="w-full bg-secondary rounded-t-md relative group">
              <div 
                className="absolute bottom-0 w-full bg-primary rounded-t-md transition-all duration-500 group-hover:opacity-80" 
                style={{ height: `${height}%` }}
              />
            </div>
          ))}
        </div>
      </div>

      <div className="bg-card rounded-2xl p-6 border border-border/50 shadow-sm flex flex-col">
        <h3 className="font-bold text-xl mb-6">Upcoming Shoots</h3>
        <div className="space-y-5 flex-1">
          {[
            { client: "Nike India", type: "Commercial Video", date: "Tomorrow, 9:00 AM", status: "Confirmed" },
            { client: "Priya & Raj", type: "Pre-Wedding", date: "Oct 12, 4:00 PM", status: "Pending" },
            { client: "TechCorp", type: "Corporate Headshots", date: "Oct 15, 10:00 AM", status: "Confirmed" },
          ].map((shoot, i) => (
            <div key={i} className="flex gap-4 items-start relative pb-4 border-b border-border/50 last:border-0">
              <div className="mt-1 h-3 w-3 rounded-full bg-primary ring-4 ring-primary/20 shrink-0" />
              <div>
                <p className="font-bold text-foreground">{shoot.client}</p>
                <div className="flex items-center gap-2 text-xs text-muted-foreground mt-1">
                  <Camera className="h-3 w-3" /> {shoot.type}
                </div>
                <div className="flex items-center gap-2 text-xs font-medium mt-2">
                  <Clock className="h-3 w-3 text-blue-500" /> {shoot.date}
                </div>
              </div>
            </div>
          ))}
        </div>
        <Button className="w-full mt-4" variant="secondary">View Calendar</Button>
      </div>
    </div>
  </div>
);

const EditProfile = () => (
  <div className="space-y-6">
    <div className="flex justify-between items-end">
      <div>
        <h2 className="text-3xl font-black tracking-tight">Creator Profile</h2>
        <p className="text-muted-foreground">Manage your public persona and gear list.</p>
      </div>
      <Button>Save Profile</Button>
    </div>

    <div className="bg-card rounded-3xl border border-border/50 shadow-sm overflow-hidden">
      {/* Cover Photo */}
      <div className="h-48 w-full bg-muted relative group">
        <img src="https://images.unsplash.com/photo-1542038784456-1ea8e935640e?q=80&w=2000&auto=format&fit=crop" alt="Cover" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <Button variant="secondary" className="gap-2"><Camera className="h-4 w-4" /> Change Cover</Button>
        </div>
      </div>
      
      <div className="p-8 pt-0 relative">
        {/* Avatar */}
        <div className="relative -mt-16 mb-6 inline-block">
          <div className="w-32 h-32 rounded-full border-4 border-card bg-secondary overflow-hidden shadow-lg">
            <img src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=400&auto=format&fit=crop" alt="Avatar" className="w-full h-full object-cover" />
          </div>
          <button className="absolute bottom-2 right-2 p-2 bg-primary text-primary-foreground rounded-full shadow-md hover:scale-105 transition-transform">
            <Edit3 className="h-4 w-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <h3 className="text-lg font-bold border-b border-border pb-2">Basic Info</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider">First Name</label>
                <input type="text" className="w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm focus:ring-2 focus:ring-primary/20 outline-none" defaultValue="Alex" />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Last Name</label>
                <input type="text" className="w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm focus:ring-2 focus:ring-primary/20 outline-none" defaultValue="Rivers" />
              </div>
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Bio</label>
              <textarea className="w-full min-h-[100px] rounded-xl border border-input bg-background px-4 py-3 text-sm focus:ring-2 focus:ring-primary/20 outline-none resize-none" defaultValue="Cinematographer & Director based in Mumbai. Passionate about telling visual stories through light and motion." />
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-bold border-b border-border pb-2">My Gear</h3>
            <div className="space-y-3">
              {['Sony FX3 Cinema Camera', 'Sony A7RV', 'Sigma 24-70mm f/2.8 Art', 'DJI Mavic 3 Pro'].map((gear, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-secondary/50 border border-border/50">
                  <span className="text-sm font-medium">{gear}</span>
                  <Button variant="ghost" size="icon" className="h-6 w-6 text-destructive hover:bg-destructive/10"><Plus className="h-4 w-4 rotate-45" /></Button>
                </div>
              ))}
              <Button variant="outline" className="w-full border-dashed gap-2"><Plus className="h-4 w-4" /> Add Equipment</Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const Portfolio = () => {
  const [filter, setFilter] = useState("all");

  const filteredItems = portfolioItems.filter(item => filter === "all" ? true : item.type === filter);

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-black tracking-tight">Master Portfolio</h2>
          <p className="text-muted-foreground">Showcase your best photos and films.</p>
        </div>
        <div className="flex bg-secondary p-1 rounded-xl">
          {['all', 'photo', 'video'].map((f) => (
            <button 
              key={f} onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-lg text-sm font-bold capitalize transition-all ${filter === f ? 'bg-background shadow-sm text-foreground' : 'text-muted-foreground hover:text-foreground'}`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence>
          {filteredItems.map((item) => (
            <motion.div 
              layout initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.2 }}
              key={item.id} 
              className={`group relative rounded-2xl overflow-hidden bg-muted cursor-pointer shadow-sm ${item.type === 'video' ? 'aspect-video' : 'aspect-[4/5]'}`}
            >
              <img src={item.image} alt={item.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              
              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-90 transition-opacity" />
              
              {/* Type Badge */}
              <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-md text-white p-2 rounded-full">
                {item.type === 'video' ? <Video className="h-4 w-4" /> : <ImageIcon className="h-4 w-4" />}
              </div>

              {/* Play button for video hover */}
              {item.type === 'video' && (
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform group-hover:scale-110">
                  <div className="bg-primary/90 text-primary-foreground p-4 rounded-full backdrop-blur-sm shadow-xl">
                    <Play className="h-8 w-8 ml-1" />
                  </div>
                </div>
              )}

              {/* Content Info */}
              <div className="absolute bottom-0 left-0 w-full p-6 translate-y-2 group-hover:translate-y-0 transition-transform">
                <p className="text-primary text-xs font-bold uppercase tracking-wider mb-1">{item.category}</p>
                <h3 className="text-white font-bold text-xl mb-3">{item.title}</h3>
                <div className="flex items-center gap-4 text-white/80 text-sm font-medium">
                  <span className="flex items-center gap-1.5"><Eye className="h-4 w-4" /> {item.views}</span>
                  <span className="flex items-center gap-1.5"><Heart className="h-4 w-4 text-rose-500" /> {item.likes}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

const Services = () => (
  <div className="space-y-8">
    <div className="flex justify-between items-end">
      <div>
        <h2 className="text-3xl font-black tracking-tight">Pricing & Packages</h2>
        <p className="text-muted-foreground">Define what you offer to clients.</p>
      </div>
      <Button className="gap-2"><Plus className="h-4 w-4" /> Create Package</Button>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {/* Package Card 1 */}
      <div className="bg-card rounded-3xl p-8 border border-border/50 shadow-sm relative overflow-hidden group hover:border-primary/50 transition-colors">
        <div className="mb-6">
          <p className="text-sm font-bold text-muted-foreground uppercase tracking-widest mb-2">Essential</p>
          <h3 className="text-4xl font-black mb-2">₹5000</h3>
          <p className="text-muted-foreground text-sm">Perfect for small portraits and personal branding.</p>
        </div>
        <ul className="space-y-4 mb-8">
          {['2 Hours Coverage', '50 Edited High-Res Photos', '1 Outfit Change', 'Online Gallery Delivery'].map((feature, i) => (
            <li key={i} className="flex items-center gap-3 text-sm font-medium">
              <CheckCircle2 className="h-5 w-5 text-primary" /> {feature}
            </li>
          ))}
        </ul>
        <Button variant="outline" className="w-full">Edit Package</Button>
      </div>

      {/* Package Card 2 - Pro (Highlighted) */}
      <div className="bg-primary text-primary-foreground rounded-3xl p-8 shadow-xl relative overflow-hidden transform md:-translate-y-4">
        <div className="absolute top-6 right-6 bg-primary-foreground/20 px-3 py-1 rounded-full text-xs font-bold backdrop-blur-md">Most Popular</div>
        <div className="mb-6">
          <p className="text-sm font-bold text-primary-foreground/80 uppercase tracking-widest mb-2">Commercial Pro</p>
          <h3 className="text-4xl font-black mb-2">₹10,500</h3>
          <p className="text-primary-foreground/90 text-sm">Comprehensive video & photo coverage for brands.</p>
        </div>
        <ul className="space-y-4 mb-8">
          {['Full Day (8 Hours) Coverage', '1 Min Cinematic Promo Video', '100+ Edited Photos', 'Drone Coverage Included', 'Commercial Usage Rights'].map((feature, i) => (
            <li key={i} className="flex items-center gap-3 text-sm font-medium">
              <CheckCircle2 className="h-5 w-5" /> {feature}
            </li>
          ))}
        </ul>
        <Button variant="secondary" className="w-full font-bold">Edit Package</Button>
      </div>

      {/* Package Card 3 */}
      <div className="bg-card rounded-3xl p-8 border border-border/50 shadow-sm relative overflow-hidden group hover:border-primary/50 transition-colors">
        <div className="mb-6">
          <p className="text-sm font-bold text-muted-foreground uppercase tracking-widest mb-2">Wedding</p>
          <h3 className="text-4xl font-black mb-2">₹15,000</h3>
          <p className="text-muted-foreground text-sm">Premium coverage for your special day.</p>
        </div>
        <ul className="space-y-4 mb-8">
          {['2 Cinematographers', '2 Photographers', '5 Min Highlight Film', 'Full Ceremony Edit', 'Premium Photo Album'].map((feature, i) => (
            <li key={i} className="flex items-center gap-3 text-sm font-medium">
              <CheckCircle2 className="h-5 w-5 text-primary" /> {feature}
            </li>
          ))}
        </ul>
        <Button variant="outline" className="w-full">Edit Package</Button>
      </div>
    </div>
  </div>
);

// --- MAIN DASHBOARD COMPONENT ---

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState("overview");

  const renderContent = () => {
    switch (activeTab) {
      case "overview": return <Overview />;
      case "profile": return <EditProfile />;
      case "portfolio": return <Portfolio />;
      case "services": return <Services />;
      case "settings": return <div className="text-center py-20"><h2 className="text-2xl font-bold">Settings Area</h2><p className="text-muted-foreground">General settings coming soon.</p></div>;
      default: return <Overview />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background selection:bg-primary/20">
      <Header />
      <main className="flex-1">
        <div className="container py-10 max-w-[1400px] mx-auto">
          <div className="flex flex-col lg:flex-row gap-10">
            
            {/* SIDEBAR */}
            <aside className="hidden lg:flex w-64 shrink-0 flex-col gap-8">
              <div className="sticky top-28 space-y-8">
                {/* Mini Profile Summary */}
                <div className="bg-card rounded-2xl p-4 border border-border/50 shadow-sm flex items-center gap-4">
                  <img src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=100&auto=format&fit=crop" className="w-12 h-12 rounded-full object-cover" alt="User" />
                  <div>
                    <h4 className="font-bold text-sm">Alex Rivers</h4>
                    <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full font-semibold">Pro Plan</span>
                  </div>
                </div>

                <nav className="space-y-1.5">
                  <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-4 px-4">Workspace</h4>
                  {sidebarLinks.map((link) => {
                    const isActive = activeTab === link.id;
                    return (
                      <button
                        key={link.id} 
                        onClick={() => setActiveTab(link.id)}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all duration-300 ${
                          isActive 
                            ? "bg-foreground text-background shadow-md scale-100" 
                            : "text-muted-foreground hover:text-foreground hover:bg-secondary scale-95 hover:scale-100"
                        }`}
                      >
                        <link.icon className={`h-4 w-4 ${isActive ? "text-background" : ""}`} />
                        {link.label}
                      </button>
                    );
                  })}
                </nav>
              </div>
            </aside>

            {/* MAIN CONTENT AREA */}
            <div className="flex-1 min-w-0">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                >
                  {renderContent()}
                </motion.div>
              </AnimatePresence>
            </div>

          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Dashboard;
