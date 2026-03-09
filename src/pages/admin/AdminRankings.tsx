import { motion } from "framer-motion";
import { Trophy, Crown, Medal, ArrowUp, ArrowDown, Minus, RefreshCw } from "lucide-react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { useState } from "react";
import { toast } from "sonner";

const rankingFactors = [
  { name: "Portfolio Quality", key: "portfolio", default: 25 },
  { name: "Client Ratings", key: "ratings", default: 25 },
  { name: "Response Rate", key: "response", default: 15 },
  { name: "Activity Level", key: "activity", default: 15 },
  { name: "Verification Status", key: "verified", default: 10 },
  { name: "Completed Bookings", key: "bookings", default: 10 },
];

const topCreators = [
  { rank: 1, name: "Vikram Singh", category: "Videographer", city: "Jaipur", score: 97, change: 0 },
  { rank: 2, name: "Priya Sharma", category: "Photographer", city: "Mumbai", score: 95, change: 1 },
  { rank: 3, name: "Meera Nair", category: "Stylist", city: "Chennai", score: 93, change: -1 },
  { rank: 4, name: "Sneha Reddy", category: "Model", city: "Bangalore", score: 91, change: 2 },
  { rank: 5, name: "Karan Malhotra", category: "Photographer", city: "Kolkata", score: 90, change: 0 },
  { rank: 6, name: "Ananya Patel", category: "Makeup Artist", city: "Mumbai", score: 89, change: -2 },
  { rank: 7, name: "Arjun Kapoor", category: "Influencer", city: "Delhi", score: 88, change: 1 },
  { rank: 8, name: "Rahul Verma", category: "Content Creator", city: "Patna", score: 82, change: 0 },
];

export default function AdminRankings() {
  const [weights, setWeights] = useState<Record<string, number>>(
    Object.fromEntries(rankingFactors.map((f) => [f.key, f.default]))
  );

  const total = Object.values(weights).reduce((a, b) => a + b, 0);

  return (
    <AdminLayout>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="font-heading text-2xl md:text-3xl font-bold">Ranking Controls</h1>
            <p className="text-muted-foreground text-sm">Configure ranking algorithm and view leaderboard</p>
          </div>
          <Button onClick={() => toast.success("Rankings recalculated")} className="gap-2">
            <RefreshCw className="h-4 w-4" />Recalculate
          </Button>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
            <div className="bg-card rounded-2xl p-6 shadow-sm border border-border">
              <h3 className="font-heading font-semibold mb-4">Algorithm Weights</h3>
              <p className={`text-xs mb-4 ${total === 100 ? "text-secondary" : "text-destructive"}`}>
                Total: {total}% {total !== 100 && "(must equal 100%)"}
              </p>
              <div className="space-y-5">
                {rankingFactors.map((factor) => (
                  <div key={factor.key}>
                    <div className="flex justify-between text-sm mb-2">
                      <span>{factor.name}</span>
                      <span className="font-medium">{weights[factor.key]}%</span>
                    </div>
                    <Slider
                      value={[weights[factor.key]]}
                      onValueChange={([v]) => setWeights((prev) => ({ ...prev, [factor.key]: v }))}
                      max={50}
                      step={5}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="bg-card rounded-2xl shadow-sm border border-border overflow-hidden">
              <div className="p-5 border-b border-border">
                <h3 className="font-heading font-semibold">Current Leaderboard</h3>
              </div>
              <div className="divide-y divide-border">
                {topCreators.map((creator) => (
                  <div key={creator.rank} className="flex items-center gap-4 p-4 hover:bg-muted/30 transition-colors">
                    <div className="w-8 text-center">
                      {creator.rank === 1 ? <Crown className="h-5 w-5 text-yellow-500 mx-auto" /> :
                       creator.rank === 2 ? <Medal className="h-5 w-5 text-gray-400 mx-auto" /> :
                       creator.rank === 3 ? <Medal className="h-5 w-5 text-amber-600 mx-auto" /> :
                       <span className="text-sm font-bold text-muted-foreground">#{creator.rank}</span>}
                    </div>
                    <div className="h-9 w-9 rounded-full bg-primary/10 flex items-center justify-center text-sm font-bold text-primary shrink-0">
                      {creator.name.charAt(0)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm">{creator.name}</p>
                      <p className="text-xs text-muted-foreground">{creator.category} · {creator.city}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-heading font-bold text-sm">{creator.score}</p>
                      <div className="flex items-center justify-end gap-1 text-xs">
                        {creator.change > 0 ? <><ArrowUp className="h-3 w-3 text-secondary" /><span className="text-secondary">+{creator.change}</span></> :
                         creator.change < 0 ? <><ArrowDown className="h-3 w-3 text-destructive" /><span className="text-destructive">{creator.change}</span></> :
                         <><Minus className="h-3 w-3 text-muted-foreground" /><span className="text-muted-foreground">—</span></>}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </AdminLayout>
  );
}
