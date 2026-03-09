import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Search, Heart, Bell, ChevronDown, FileText, Info, HelpCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

// Main Navigation Links
const navLinks = [
  { href: "/", label: "Home" },
  { href: "/search", label: "Discover" },
  { href: "/categories", label: "Categories" },
  { href: "/rankings", label: "Rankings" },
  { href: "/map", label: "Map" },
];

// "More" Dropdown Links with Icons
const moreLinks = [
  { 
    id: "blog", 
    href: "/blog", 
    label: "Blog", 
    icon: FileText,
    desc: "Read our latest articles"
  },
  { 
    id: "how-it-works", 
    href: "/how-it-works", 
    label: "How It Works", 
    icon: Info,
    desc: "Learn about our platform"
  },
  { 
    id: "help", 
    href: "/help", 
    label: "Help Center", 
    icon: HelpCircle,
    desc: "Get support and answers"
  },
];

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMoreHovered, setIsMoreHovered] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => {
    if (path === "/") return location.pathname === "/";
    return location.pathname.startsWith(path);
  };

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Glass background */}
      <div className="absolute inset-0 glass border-b border-border/50 backdrop-blur-md bg-background/80" />
      
      <div className="container relative">
        <div className="flex h-16 items-center justify-between md:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 transition-transform hover:scale-105">
            <div className="flex items-center justify-center w-10 h-10 rounded-xl gradient-primary shadow-lg shadow-primary/20">
              <span className="text-xl font-bold text-white">L</span>
            </div>
            <span className="font-heading text-xl font-bold text-foreground">
              Lume<span className="text-primary">link</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className={cn(
                  "px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200",
                  isActive(link.href)
                    ? "text-primary bg-primary/10"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                )}
              >
                {link.label}
              </Link>
            ))}

            {/* ---> "MORE" DROPDOWN (Desktop) <--- */}
            <div 
              className="relative"
              onMouseEnter={() => setIsMoreHovered(true)}
              onMouseLeave={() => setIsMoreHovered(false)}
            >
              <button className={cn(
                "flex items-center gap-1 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200",
                isMoreHovered ? "text-foreground bg-muted" : "text-muted-foreground hover:text-foreground hover:bg-muted"
              )}>
                More 
                <ChevronDown className={cn("h-4 w-4 transition-transform duration-200", isMoreHovered && "rotate-180")} />
              </button>

              <AnimatePresence>
                {isMoreHovered && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full right-0 mt-2 w-64 p-2 bg-background border border-border/50 rounded-xl shadow-xl glass"
                  >
                    {moreLinks.map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.id}
                          to={item.href}
                          className="flex items-start gap-3 p-3 rounded-lg hover:bg-muted transition-colors group"
                        >
                          <div className="p-2 rounded-md bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                            <Icon className="h-4 w-4" />
                          </div>
                          <div>
                            <div className="text-sm font-medium text-foreground">{item.label}</div>
                            <div className="text-xs text-muted-foreground">{item.desc}</div>
                          </div>
                        </Link>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            {/* ---> END "MORE" DROPDOWN <--- */}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-3">
            <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground rounded-full">
              <Search className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground rounded-full">
              <Heart className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground relative rounded-full">
              <Bell className="h-5 w-5" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full border-2 border-background" />
            </Button>
            
            <div className="w-px h-6 bg-border mx-1" />
            
            <Button variant="ghost" size="sm" className="rounded-full" asChild>
              <Link to="/login">Log in</Link>
            </Button>
            <Button size="sm" className="gradient-primary text-primary-foreground hover:opacity-90 rounded-full shadow-md shadow-primary/20" asChild>
              <Link to="/register">Join as Creator</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-border bg-background/95 backdrop-blur-xl"
          >
            <div className="container py-4 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className={cn(
                    "block px-4 py-3 rounded-xl text-base font-medium transition-colors",
                    isActive(link.href)
                      ? "text-primary bg-primary/10"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted"
                  )}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}

              {/* ---> "MORE" LINKS (Mobile) <--- */}
              <div className="pt-2 pb-2 mt-2 border-y border-border/50">
                <div className="px-4 py-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  More
                </div>
                <div className="space-y-1 mt-1">
                  {moreLinks.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.id}
                        to={item.href}
                        className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        <Icon className="h-5 w-5" />
                        {item.label}
                      </Link>
                    );
                  })}
                </div>
              </div>
              
              <div className="pt-4 space-y-3 mt-4">
                <Button variant="outline" className="w-full rounded-xl" asChild>
                  <Link to="/login">Log in</Link>
                </Button>
                <Button className="w-full gradient-primary text-primary-foreground rounded-xl" asChild>
                  <Link to="/register">Join as Creator</Link>
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
