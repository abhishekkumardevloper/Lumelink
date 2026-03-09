import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Lock, User, Eye, EyeOff, ArrowRight, Camera, Sparkles, Briefcase } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

// Updated list based on your categories
const creatorCategories = [
  { value: "photographer", label: "Photographer" },
  { value: "videographer", label: "Videographer" },
  { value: "influencer", label: "Influencer" },
  { value: "content-creator", label: "Content Creator" },
  { value: "model", label: "Model" },
  { value: "makeup-artist", label: "Makeup Artist" },
  { value: "stylist", label: "Stylist" },
];

const Register = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [accountType, setAccountType] = useState<"client" | "creator">("client");
  const [creatorType, setCreatorType] = useState<string>("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Logic for form submission goes here
    console.log({ accountType, creatorType });
  };

  return (
    <div className="min-h-screen flex">
      <div className="flex-1 flex items-center justify-center p-8 bg-background relative overflow-hidden">
        
        {/* Abstract shapes for background */}
        <div className="absolute top-[-10%] left-[-10%] w-64 h-64 bg-primary/5 rounded-full blur-[80px] pointer-events-none" />
        <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-secondary/5 rounded-full blur-[100px] pointer-events-none" />

        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }} 
          className="w-full max-w-md relative z-10"
        >
          {/* Logo Section */}
          <Link to="/" className="flex items-center gap-2 mb-8 group w-fit">
            <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center group-hover:scale-105 transition-transform shadow-lg shadow-primary/20">
              <span className="text-xl font-bold text-white">L</span>
            </div>
            <span className="font-heading text-xl font-bold text-foreground">
              Lume<span className="text-primary">link</span>
            </span>
          </Link>

          <h1 className="font-heading text-3xl font-bold mb-2">Create your account</h1>
          <p className="text-muted-foreground mb-8">Join the Lumelink community and grow.</p>

          {/* Account Type Toggle */}
          <div className="flex gap-4 mb-8">
            <button 
              type="button"
              onClick={() => setAccountType("client")}
              className={`flex-1 p-4 rounded-2xl border-2 transition-all duration-300 text-center relative overflow-hidden ${
                accountType === "client" 
                  ? "border-primary bg-primary/5 shadow-md shadow-primary/10" 
                  : "border-border hover:border-primary/30 hover:bg-muted/50"
              }`}
            >
              <Sparkles className={`h-6 w-6 mx-auto mb-2 transition-colors duration-300 ${accountType === "client" ? "text-primary" : "text-muted-foreground"}`} />
              <p className={`font-heading font-semibold text-sm ${accountType === "client" ? "text-foreground" : "text-muted-foreground"}`}>I'm a Client</p>
              <p className="text-xs text-muted-foreground mt-1">Looking for creators</p>
              {accountType === "client" && <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-1 bg-primary" />}
            </button>
            
            <button 
              type="button"
              onClick={() => setAccountType("creator")}
              className={`flex-1 p-4 rounded-2xl border-2 transition-all duration-300 text-center relative overflow-hidden ${
                accountType === "creator" 
                  ? "border-secondary bg-secondary/5 shadow-md shadow-secondary/10" 
                  : "border-border hover:border-secondary/30 hover:bg-muted/50"
              }`}
            >
              <Camera className={`h-6 w-6 mx-auto mb-2 transition-colors duration-300 ${accountType === "creator" ? "text-secondary" : "text-muted-foreground"}`} />
              <p className={`font-heading font-semibold text-sm ${accountType === "creator" ? "text-foreground" : "text-muted-foreground"}`}>I'm a Creator</p>
              <p className="text-xs text-muted-foreground mt-1">Showcase my work</p>
              {accountType === "creator" && <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-1 bg-secondary" />}
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            
            {/* Conditional Dropdown for Creators with Smooth Animation */}
            <AnimatePresence mode="wait">
              {accountType === "creator" && (
                <motion.div 
                  initial={{ opacity: 0, height: 0, y: -10 }}
                  animate={{ opacity: 1, height: "auto", y: 0 }}
                  exit={{ opacity: 0, height: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="mb-4 overflow-hidden"
                >
                  <label className="text-sm font-medium text-foreground mb-1.5 block">What kind of creator are you?</label>
                  <Select value={creatorType} onValueChange={setCreatorType} required={accountType === "creator"}>
                    <SelectTrigger className="h-12 w-full rounded-xl border-border bg-background focus:ring-secondary focus:border-secondary transition-all">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Briefcase className="h-4 w-4" />
                        <SelectValue placeholder="Select your profession" />
                      </div>
                    </SelectTrigger>
                    <SelectContent className="rounded-xl border-border">
                      {creatorCategories.map((category) => (
                        <SelectItem key={category.value} value={category.value} className="cursor-pointer hover:bg-muted">
                          {category.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="relative group">
              <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
              <Input placeholder="Full name" className="pl-11 h-12 rounded-xl focus-visible:ring-primary/50" required />
            </div>
            
            <div className="relative group">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
              <Input type="email" placeholder="Email address" className="pl-11 h-12 rounded-xl focus-visible:ring-primary/50" required />
            </div>
            
            <div className="relative group">
              <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
              <Input type={showPassword ? "text" : "password"} placeholder="Password" className="pl-11 pr-11 h-12 rounded-xl focus-visible:ring-primary/50" required />
              <button 
                type="button" 
                onClick={() => setShowPassword(!showPassword)} 
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                tabIndex={-1}
              >
                {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </div>

            <Button 
              type="submit" 
              className={`w-full h-12 mt-2 text-base font-semibold text-white rounded-xl shadow-lg transition-all duration-300 hover:scale-[1.02] ${
                accountType === "creator" ? "gradient-secondary shadow-secondary/20" : "gradient-primary shadow-primary/20"
              }`}
            >
              Create Account <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </form>

          <p className="mt-6 text-xs text-muted-foreground text-center leading-relaxed">
            By signing up, you agree to our <a href="#" className="underline hover:text-foreground transition-colors">Terms of Service</a> and <a href="#" className="underline hover:text-foreground transition-colors">Privacy Policy</a>.
          </p>
          
          <div className="mt-6 text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link to="/login" className={`font-semibold transition-colors hover:underline ${accountType === "creator" ? "text-secondary" : "text-primary"}`}>
              Log in
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Right Side Info Panel */}
      <div className={`hidden lg:flex flex-1 items-center justify-center p-12 transition-colors duration-500 ${accountType === "creator" ? "gradient-secondary" : "gradient-hero"}`}>
        <AnimatePresence mode="wait">
          <motion.div 
            key={accountType}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="text-center text-white max-w-lg"
          >
            <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-6 backdrop-blur-sm">
              {accountType === "creator" ? <Camera className="h-8 w-8 text-white" /> : <Sparkles className="h-8 w-8 text-white" />}
            </div>
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6 leading-tight">
              {accountType === "creator" ? "Showcase Your Unique Talent" : "Find Perfect Creators Instantly"}
            </h2>
            <p className="text-white/80 text-lg md:text-xl leading-relaxed">
              {accountType === "creator" 
                ? "Get discovered by top brands and local clients. Build your portfolio, set your rates, and grow your career with Lumelink." 
                : "Browse verified, top-ranked creators in your city. Compare portfolios, read reviews, and book talent with complete confidence."}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Register;
