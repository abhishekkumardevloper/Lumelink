import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { allCategories, mockCreators } from "@/data/mockData";
import { CATEGORY_LABELS, CATEGORY_ICONS, CreatorCategory } from "@/types/creator";

const categoryImages: Record<CreatorCategory, string> = {
  photographer: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600&h=400&fit=crop",
  influencer: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=600&h=400&fit=crop",
  videographer: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=600&h=400&fit=crop",
  model: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=600&h=400&fit=crop",
  "content-creator": "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&h=400&fit=crop",
  "makeup-artist": "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=600&h=400&fit=crop",
  stylist: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop",
};

const Categories = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <section className="py-16 md:py-24">
          <div className="container">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
              <h1 className="font-heading text-4xl md:text-5xl font-bold mb-4">Browse by Category</h1>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">Find the perfect creative talent for your next project</p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {allCategories.map((cat, i) => {
                const count = mockCreators.filter(c => c.category === cat).length;
                return (
                  <motion.div key={cat} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
                    onClick={() => navigate(`/search?category=${cat}`)}
                    className="group relative rounded-3xl overflow-hidden cursor-pointer aspect-[4/3] shadow-card hover:shadow-card-hover transition-all">
                    <img src={categoryImages[cat]} alt={CATEGORY_LABELS[cat]} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                    <div className="absolute bottom-6 left-6 right-6">
                      <span className="text-3xl mb-2 block">{CATEGORY_ICONS[cat]}</span>
                      <h3 className="font-heading text-2xl font-bold text-white">{CATEGORY_LABELS[cat]}</h3>
                      <p className="text-white/70 text-sm mt-1">{count} creators available</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Categories;
