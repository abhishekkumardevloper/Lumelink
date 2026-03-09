import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Search from "./pages/Search";
import CreatorProfile from "./pages/CreatorProfile";
import Categories from "./pages/Categories";
import Rankings from "./pages/Rankings";
import About from "./pages/About";
import Map from "./pages/map";
import HowItWorks from "./pages/HowItWorks";
import Blog from "./pages/Blog";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import ClientDashboard from "./pages/ClientDashboard";
import CityCreators from "./pages/CityCreators";
import Contact from "./pages/Contact";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";
import Pricing from "./pages/Pricing";
import Help from "./pages/Help";
import NotFound from "./pages/NotFound";

// Admin pages
import AdminOverview from "./pages/admin/AdminOverview";
import AdminUsers from "./pages/admin/AdminUsers";
import AdminVerification from "./pages/admin/AdminVerification";
import AdminContent from "./pages/admin/AdminContent";
import AdminRankings from "./pages/admin/AdminRankings";
import AdminFeatured from "./pages/admin/AdminFeatured";
import AdminDisputes from "./pages/admin/AdminDisputes";
import AdminReports from "./pages/admin/AdminReports";
import AdminSettings from "./pages/admin/AdminSettings";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/search" element={<Search />} />
          <Route path="/creator/:id" element={<CreatorProfile />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="/rankings" element={<Rankings />} />
          <Route path="/about" element={<About />} />
          <Route path="/map" element={<Map />} />
          <Route path="/how-it-works" element={<HowItWorks />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/register/creator" element={<Register />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/client" element={<ClientDashboard />} />
          <Route path="/cities/:city" element={<CityCreators />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/help" element={<Help />} />

          {/* Admin routes */}
          <Route path="/admin" element={<AdminOverview />} />
          <Route path="/admin/users" element={<AdminUsers />} />
          <Route path="/admin/verification" element={<AdminVerification />} />
          <Route path="/admin/content" element={<AdminContent />} />
          <Route path="/admin/rankings" element={<AdminRankings />} />
          <Route path="/admin/featured" element={<AdminFeatured />} />
          <Route path="/admin/disputes" element={<AdminDisputes />} />
          <Route path="/admin/reports" element={<AdminReports />} />
          <Route path="/admin/settings" element={<AdminSettings />} />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
