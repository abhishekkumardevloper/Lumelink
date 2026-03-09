import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Trophy, TrendingUp, TrendingDown, Minus, Crown, Medal } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { StarRating } from "@/components/shared/StarRating";
import { CategoryPill } from "@/components/shared/CategoryPill";
import { VerifiedBadge } from "@/components/shared/VerifiedBadge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { mockCreators, indianCities, allCategories } from "@/data/mockData";
import { CATEGORY_LABELS } from "@/types/creator";

const Rankings = () => {
  const navigate = useNavigate();
  const [cityFilter, setCityFilter] = useState("");
  const [catFilter, setCatFilter] = useState("");

  let ranked = [...mockCreators].sort((a, b) => b.rankScore - a.rankScore);
  if (cityFilter) ranked = ranked.filter(c => c.city === cityFilter);
  if (catFilter) ranked = ranked.filter(c => c.category === catFilter);

  const getRankIcon = (i: number) => {
    if (i === 0) return <Crown className="h-6 w-6 text-primary" />;
    if (i === 1) return <Medal className="h-6 w-6 text-muted-foreground" />;
    if (i === 2) return <Medal className="h-6 w-6 text-primary-glow" />;
    return <span className="font-heading font-bold text-lg text-muted-foreground">#{i + 1}</span>;
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <section className="py-16">
          <div className="container">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
                <Trophy className="h-4 w-4" /> Leaderboard
              </div>
              <h1 className="font-heading text-4xl md:text-5xl font-bold mb-4">Creator Rankings</h1>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">Transparent, data-driven rankings updated weekly</p>
            </motion.div>

            <div className="flex flex-wrap gap-3 justify-center mb-8">
              <Select value={cityFilter} onValueChange={setCityFilter}>
                <SelectTrigger className="w-40"><SelectValue placeholder="All Cities" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Cities</SelectItem>
                  {indianCities.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                </SelectContent>
              </Select>
              <Select value={catFilter} onValueChange={setCatFilter}>
                <SelectTrigger className="w-44"><SelectValue placeholder="All Categories" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  {allCategories.map(c => <SelectItem key={c} value={c}>{CATEGORY_LABELS[c]}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>

            {/* Ranking Algorithm Info */}
            <div className="bg-card rounded-2xl p-6 shadow-card mb-8 max-w-2xl mx-auto">
              <h3 className="font-heading font-semibold text-sm mb-3 text-center">How Rankings Work</h3>
              <div className="grid grid-cols-3 md:grid-cols-6 gap-3 text-center">
                {[["Portfolio", "25%"], ["Ratings", "25%"], ["Response", "15%"], ["Activity", "15%"], ["Verified", "10%"], ["Bookings", "10%"]].map(([label, pct]) => (
                  <div key={label} className="p-2 bg-muted rounded-xl">
                    <p className="font-heading font-bold text-primary text-sm">{pct}</p>
                    <p className="text-xs text-muted-foreground">{label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="max-w-3xl mx-auto space-y-3">
              {ranked.map((creator, i) => (
                <motion.div key={creator.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}
                  onClick={() => navigate(`/creator/${creator.id}`)}
                  className={`flex items-center gap-4 p-4 rounded-2xl cursor-pointer transition-all hover:shadow-card-hover ${i === 0 ? "bg-gradient-to-r from-yellow-500/10 to-amber-500/5 border border-yellow-500/20" : "bg-card shadow-card"}`}>
                  <div className="w-10 text-center shrink-0">{getRankIcon(i)}</div>
                  <img src={creator.avatarUrl} alt={creator.name} className="w-12 h-12 rounded-xl object-cover shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-heading font-semibold truncate">{creator.name}</span>
                      {creator.isVerified && <VerifiedBadge size="sm" />}
                    </div>
                    <div className="flex items-center gap-2 mt-0.5">
                      <CategoryPill category={creator.category} size="sm" showIcon={false} />
                      <span className="text-xs text-muted-foreground">{creator.city}</span>
                    </div>
                  </div>
                  <StarRating rating={creator.rating} size="sm" />
                  <div className="text-right shrink-0">
                    <p className="font-heading font-bold text-primary">{creator.rankScore}</p>
                    <div className="flex items-center gap-1 text-xs text-secondary"><TrendingUp className="h-3 w-3" />+2</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Rankings;
