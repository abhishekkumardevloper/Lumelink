import { useState, useMemo } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { SlidersHorizontal, Grid3X3, List, MapPin, X } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CreatorCard } from "@/components/shared/CreatorCard";
import { CategoryPill } from "@/components/shared/CategoryPill";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { mockCreators, indianCities, allCategories } from "@/data/mockData";
import { CATEGORY_LABELS, CreatorCategory } from "@/types/creator";

const Search = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [sortBy, setSortBy] = useState("rank");
  const [selectedCity, setSelectedCity] = useState(searchParams.get("city") || "");
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get("category") || "");
  const [budget, setBudget] = useState([
    Number(searchParams.get("minBudget")) || 5000,
    Number(searchParams.get("maxBudget")) || 500000,
  ]);
  const [minRating, setMinRating] = useState(0);
  const [verifiedOnly, setVerifiedOnly] = useState(false);

  const filteredCreators = useMemo(() => {
    let results = [...mockCreators];
    if (selectedCity) results = results.filter(c => c.city.toLowerCase() === selectedCity.toLowerCase());
    if (selectedCategory) results = results.filter(c => c.category === selectedCategory);
    if (verifiedOnly) results = results.filter(c => c.isVerified);
    if (minRating > 0) results = results.filter(c => c.rating >= minRating);
    results = results.filter(c => c.priceRange.min >= budget[0] || c.priceRange.max <= budget[1]);

    switch (sortBy) {
      case "rank": return results.sort((a, b) => b.rankScore - a.rankScore);
      case "rating": return results.sort((a, b) => b.rating - a.rating);
      case "price-low": return results.sort((a, b) => a.priceRange.min - b.priceRange.min);
      case "price-high": return results.sort((a, b) => b.priceRange.max - a.priceRange.max);
      case "reviews": return results.sort((a, b) => b.reviewCount - a.reviewCount);
      default: return results;
    }
  }, [selectedCity, selectedCategory, budget, minRating, verifiedOnly, sortBy]);

  const clearFilters = () => {
    setSelectedCity("");
    setSelectedCategory("");
    setBudget([5000, 500000]);
    setMinRating(0);
    setVerifiedOnly(false);
  };

  const formatBudget = (v: number) => v >= 100000 ? `₹${(v / 100000).toFixed(0)}L` : `₹${(v / 1000).toFixed(0)}K`;

  const FilterPanel = () => (
    <div className="space-y-6">
      <div>
        <label className="text-sm font-medium mb-2 block">City</label>
        <Select value={selectedCity} onValueChange={setSelectedCity}>
          <SelectTrigger><SelectValue placeholder="All cities" /></SelectTrigger>
          <SelectContent>{indianCities.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
        </Select>
      </div>
      <div>
        <label className="text-sm font-medium mb-3 block">Category</label>
        <div className="flex flex-wrap gap-2">
          {allCategories.map(cat => (
            <button key={cat} onClick={() => setSelectedCategory(selectedCategory === cat ? "" : cat)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${selectedCategory === cat ? "bg-primary text-primary-foreground border-primary" : "bg-muted text-muted-foreground border-border hover:border-primary/50"}`}>
              {CATEGORY_LABELS[cat]}
            </button>
          ))}
        </div>
      </div>
      <div>
        <div className="flex justify-between mb-2">
          <label className="text-sm font-medium">Budget Range</label>
          <span className="text-xs text-muted-foreground">{formatBudget(budget[0])} - {formatBudget(budget[1])}</span>
        </div>
        <Slider value={budget} onValueChange={setBudget} min={5000} max={500000} step={5000} />
      </div>
      <div>
        <label className="text-sm font-medium mb-2 block">Min Rating</label>
        <div className="flex gap-2">
          {[0, 4, 4.5, 4.8].map(r => (
            <button key={r} onClick={() => setMinRating(r)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${minRating === r ? "bg-primary text-primary-foreground border-primary" : "bg-muted text-muted-foreground border-border"}`}>
              {r === 0 ? "Any" : `${r}+`}
            </button>
          ))}
        </div>
      </div>
      <div className="flex items-center justify-between">
        <label className="text-sm font-medium">Verified Only</label>
        <Switch checked={verifiedOnly} onCheckedChange={setVerifiedOnly} />
      </div>
      <Button variant="outline" className="w-full" onClick={clearFilters}>Clear All Filters</Button>
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <div className="container py-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="font-heading text-3xl font-bold">Discover Creators</h1>
              <p className="text-muted-foreground mt-1">{filteredCreators.length} creators found</p>
            </div>
            <div className="flex items-center gap-3">
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-40"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="rank">Top Ranked</SelectItem>
                  <SelectItem value="rating">Highest Rated</SelectItem>
                  <SelectItem value="price-low">Price: Low to High</SelectItem>
                  <SelectItem value="price-high">Price: High to Low</SelectItem>
                  <SelectItem value="reviews">Most Reviews</SelectItem>
                </SelectContent>
              </Select>
              <div className="hidden md:flex border rounded-lg">
                <button onClick={() => setViewMode("grid")} className={`p-2 ${viewMode === "grid" ? "bg-primary text-primary-foreground" : "text-muted-foreground"} rounded-l-lg`}><Grid3X3 className="h-4 w-4" /></button>
                <button onClick={() => setViewMode("list")} className={`p-2 ${viewMode === "list" ? "bg-primary text-primary-foreground" : "text-muted-foreground"} rounded-r-lg`}><List className="h-4 w-4" /></button>
              </div>
              <Sheet>
                <SheetTrigger asChild><Button variant="outline" className="md:hidden"><SlidersHorizontal className="h-4 w-4 mr-2" />Filters</Button></SheetTrigger>
                <SheetContent><SheetHeader><SheetTitle>Filters</SheetTitle></SheetHeader><div className="mt-6"><FilterPanel /></div></SheetContent>
              </Sheet>
            </div>
          </div>

          <div className="flex gap-8">
            <aside className="hidden md:block w-72 shrink-0">
              <div className="sticky top-24 bg-card rounded-2xl p-6 shadow-card">
                <h3 className="font-heading font-semibold mb-4">Filters</h3>
                <FilterPanel />
              </div>
            </aside>

            <div className="flex-1">
              {filteredCreators.length === 0 ? (
                <div className="text-center py-20">
                  <p className="text-muted-foreground text-lg">No creators match your filters.</p>
                  <Button variant="outline" className="mt-4" onClick={clearFilters}>Clear Filters</Button>
                </div>
              ) : (
                <div className={viewMode === "grid" ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" : "space-y-4"}>
                  {filteredCreators.map((creator, i) => (
                    <motion.div key={creator.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                      <CreatorCard creator={creator} variant={viewMode === "list" ? "compact" : "default"} onView={(id) => navigate(`/creator/${id}`)} />
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Search;
