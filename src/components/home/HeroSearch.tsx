import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Search, MapPin, ChevronDown, SlidersHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Slider } from "@/components/ui/slider";
import { indianCities, allCategories } from "@/data/mockData";
import { CATEGORY_LABELS, CreatorCategory } from "@/types/creator";

interface HeroSearchProps {
  className?: string;
}

export function HeroSearch({ className }: HeroSearchProps) {
  const navigate = useNavigate();
  const [city, setCity] = useState("");
  const [category, setCategory] = useState<string>("");
  const [budget, setBudget] = useState([5000, 100000]);
  const [showBudget, setShowBudget] = useState(false);

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (city) params.set("city", city);
    if (category) params.set("category", category);
    if (budget[0] > 5000 || budget[1] < 100000) {
      params.set("minBudget", budget[0].toString());
      params.set("maxBudget", budget[1].toString());
    }
    navigate(`/search?${params.toString()}`);
  };

  const formatBudget = (value: number) => {
    if (value >= 100000) return `₹${(value / 100000).toFixed(0)}L`;
    if (value >= 1000) return `₹${(value / 1000).toFixed(0)}K`;
    return `₹${value}`;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className={cn(
        "w-full max-w-4xl mx-auto",
        className
      )}
    >
      <div className="bg-card rounded-2xl shadow-card-hover p-2 md:p-3">
        <div className="flex flex-col md:flex-row gap-2">
          {/* City Search */}
          <div className="flex-1 relative">
            <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Select value={city} onValueChange={setCity}>
              <SelectTrigger className="h-12 md:h-14 pl-12 border-0 bg-muted/50 rounded-xl text-base">
                <SelectValue placeholder="Select city" />
              </SelectTrigger>
              <SelectContent>
                {indianCities.map((c) => (
                  <SelectItem key={c} value={c}>
                    {c}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Category */}
          <div className="flex-1 relative">
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger className="h-12 md:h-14 border-0 bg-muted/50 rounded-xl text-base">
                <SelectValue placeholder="Creator type" />
              </SelectTrigger>
              <SelectContent>
                {allCategories.map((cat) => (
                  <SelectItem key={cat} value={cat}>
                    {CATEGORY_LABELS[cat]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Budget Filter */}
          <Popover open={showBudget} onOpenChange={setShowBudget}>
            <PopoverTrigger asChild>
              <Button
                variant="ghost"
                className={cn(
                  "h-12 md:h-14 px-4 bg-muted/50 rounded-xl justify-between min-w-[140px]",
                  showBudget && "ring-2 ring-primary"
                )}
              >
                <span className="text-muted-foreground">Budget</span>
                <SlidersHorizontal className="h-4 w-4 ml-2" />
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-80 p-4" align="end">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Budget Range</span>
                  <span className="text-sm text-muted-foreground">
                    {formatBudget(budget[0])} - {formatBudget(budget[1])}
                  </span>
                </div>
                <Slider
                  value={budget}
                  onValueChange={setBudget}
                  min={5000}
                  max={500000}
                  step={5000}
                  className="mt-2"
                />
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>₹5K</span>
                  <span>₹5L+</span>
                </div>
              </div>
            </PopoverContent>
          </Popover>

          {/* Search Button */}
          <Button
            onClick={handleSearch}
            size="lg"
            className="h-12 md:h-14 px-8 gradient-primary text-primary-foreground rounded-xl hover:opacity-90 transition-opacity"
          >
            <Search className="h-5 w-5 mr-2" />
            <span className="hidden sm:inline">Search</span>
          </Button>
        </div>
      </div>

      {/* Quick Filters */}
      <div className="flex flex-wrap items-center justify-center gap-2 mt-4">
        <span className="text-sm text-muted-foreground">Popular:</span>
        {["Photographer in Mumbai", "Influencer in Delhi", "Model in Bangalore"].map(
          (term) => (
            <button
              key={term}
              onClick={() => {
                const [cat, , loc] = term.split(" ");
                setCategory(cat.toLowerCase() as CreatorCategory);
                setCity(loc);
              }}
              className="px-3 py-1 text-sm rounded-full bg-card hover:bg-muted transition-colors border border-border"
            >
              {term}
            </button>
          )
        )}
      </div>
    </motion.div>
  );
}
