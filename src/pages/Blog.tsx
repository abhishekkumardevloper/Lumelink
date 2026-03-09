import { motion } from "framer-motion";
import { Clock, ArrowRight } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";

const posts = [
  { id: "1", title: "10 Tips to Build a Killer Creator Portfolio", excerpt: "Stand out from the crowd with these portfolio optimization strategies.", image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600&h=400&fit=crop", category: "Tips", readTime: "5 min", date: "Feb 28, 2026" },
  { id: "2", title: "How Lumelink Rankings Work", excerpt: "A transparent look at our data-driven ranking algorithm.", image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&h=400&fit=crop", category: "Platform", readTime: "4 min", date: "Feb 20, 2026" },
  { id: "3", title: "Pricing Your Services: A Creator's Guide", excerpt: "Learn how to price competitively without undervaluing your work.", image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=600&h=400&fit=crop", category: "Guide", readTime: "7 min", date: "Feb 15, 2026" },
  { id: "4", title: "Top Creator Trends for 2026", excerpt: "What's shaping the creator economy this year and how to stay ahead.", image: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=600&h=400&fit=crop", category: "Trends", readTime: "6 min", date: "Feb 10, 2026" },
  { id: "5", title: "Client Success Story: Wedding Photography", excerpt: "How one client found their dream photographer through Lumelink.", image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=600&h=400&fit=crop", category: "Stories", readTime: "3 min", date: "Feb 5, 2026" },
  { id: "6", title: "Mastering Your Response Rate", excerpt: "Why response time matters and how to improve it for better rankings.", image: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=600&h=400&fit=crop", category: "Tips", readTime: "4 min", date: "Jan 28, 2026" },
];

const Blog = () => (
  <div className="min-h-screen flex flex-col">
    <Header />
    <main className="flex-1">
      <section className="py-16 md:py-24">
        <div className="container">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
            <h1 className="font-heading text-4xl md:text-5xl font-bold mb-4">Blog & Resources</h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">Tips, guides, and stories from the Lumelink community</p>
          </motion.div>

          {/* Featured Post */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="mb-12 rounded-3xl overflow-hidden bg-card shadow-card cursor-pointer group">
            <div className="grid md:grid-cols-2">
              <div className="aspect-[16/10] md:aspect-auto overflow-hidden">
                <img src={posts[0].image} alt={posts[0].title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-8 md:p-12 flex flex-col justify-center">
                <span className="text-xs font-medium text-primary bg-primary/10 px-3 py-1 rounded-full w-fit mb-4">{posts[0].category}</span>
                <h2 className="font-heading text-2xl md:text-3xl font-bold mb-3">{posts[0].title}</h2>
                <p className="text-muted-foreground mb-4">{posts[0].excerpt}</p>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <span>{posts[0].date}</span>
                  <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{posts[0].readTime}</span>
                </div>
              </div>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.slice(1).map((post, i) => (
              <motion.div key={post.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: (i + 1) * 0.08 }}
                className="bg-card rounded-2xl overflow-hidden shadow-card cursor-pointer group hover:shadow-card-hover transition-all">
                <div className="aspect-[16/10] overflow-hidden">
                  <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-5">
                  <span className="text-xs font-medium text-primary bg-primary/10 px-2.5 py-0.5 rounded-full">{post.category}</span>
                  <h3 className="font-heading font-semibold text-lg mt-3 mb-2 line-clamp-2">{post.title}</h3>
                  <p className="text-muted-foreground text-sm line-clamp-2">{post.excerpt}</p>
                  <div className="flex items-center gap-3 mt-4 text-xs text-muted-foreground">
                    <span>{post.date}</span>
                    <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{post.readTime}</span>
                  </div>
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

export default Blog;
