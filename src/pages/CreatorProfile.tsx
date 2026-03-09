import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { MapPin, MessageCircle, Calendar, Star, Clock, Globe, Instagram, Youtube, Twitter, Share2, Heart, ArrowLeft, CheckCircle } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { StarRating } from "@/components/shared/StarRating";
import { RankBadge } from "@/components/shared/RankBadge";
import { CategoryPill } from "@/components/shared/CategoryPill";
import { VerifiedBadge } from "@/components/shared/VerifiedBadge";
import { AvailabilityIndicator } from "@/components/shared/AvailabilityIndicator";
import { PriceRange } from "@/components/shared/PriceRange";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { mockCreators } from "@/data/mockData";

const mockPortfolio = [
  "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=600&h=400&fit=crop",
  "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=600&h=600&fit=crop",
  "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600&h=400&fit=crop",
  "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=600&h=600&fit=crop",
  "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop",
  "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&h=400&fit=crop",
];

const mockReviews = [
  { id: "1", name: "Raj Kumar", rating: 5, text: "Absolutely phenomenal work! Priya captured our brand story perfectly.", date: "2 weeks ago", avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop" },
  { id: "2", name: "Aisha Khan", rating: 5, text: "Professional, creative, and very responsive. Highly recommended!", date: "1 month ago", avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop" },
  { id: "3", name: "Vikram Patel", rating: 4, text: "Great eye for detail. Delivered on time and exceeded expectations.", date: "2 months ago", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop" },
];

const mockServices = [
  { id: "1", title: "Brand Photoshoot", description: "Full-day brand photography with 50+ edited images", price: 25000, duration: "8 hours" },
  { id: "2", title: "Portrait Session", description: "2-hour portrait session with 20 edited images", price: 12000, duration: "2 hours" },
  { id: "3", title: "Event Coverage", description: "Complete event photography with same-day previews", price: 35000, duration: "Full day" },
];

const CreatorProfile = () => {
  const { id } = useParams();
  const creator = mockCreators.find(c => c.id === id);

  if (!creator) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="font-heading text-2xl font-bold mb-2">Creator not found</h1>
            <Button asChild><Link to="/search">Browse Creators</Link></Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Cover */}
        <div className="relative h-64 md:h-80 overflow-hidden">
          <img src={creator.coverUrl || creator.avatarUrl} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
          <div className="absolute top-4 left-4">
            <Button variant="ghost" size="sm" className="glass" asChild>
              <Link to="/search"><ArrowLeft className="h-4 w-4 mr-2" />Back</Link>
            </Button>
          </div>
        </div>

        <div className="container -mt-20 relative z-10">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Left: Profile Info */}
            <div className="lg:w-2/3">
              <div className="bg-card rounded-2xl p-6 shadow-card mb-6">
                <div className="flex flex-col sm:flex-row gap-6">
                  <div className="relative shrink-0">
                    <img src={creator.avatarUrl} alt={creator.name} className="w-28 h-28 rounded-2xl object-cover border-4 border-card" />
                    {creator.isVerified && <div className="absolute -bottom-2 -right-2"><VerifiedBadge size="lg" /></div>}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between flex-wrap gap-4">
                      <div>
                        <h1 className="font-heading text-2xl md:text-3xl font-bold">{creator.name}</h1>
                        <div className="flex items-center gap-3 mt-2 flex-wrap">
                          <CategoryPill category={creator.category} />
                          <span className="flex items-center gap-1 text-muted-foreground text-sm"><MapPin className="h-4 w-4" />{creator.city}, {creator.state}</span>
                          <AvailabilityIndicator isOnline={creator.isOnline} variant="badge" />
                        </div>
                      </div>
                      <RankBadge rank={creator.cityRank} city={creator.city} size="lg" />
                    </div>
                    <div className="flex items-center gap-6 mt-4 flex-wrap">
                      <StarRating rating={creator.rating} reviewCount={creator.reviewCount} size="md" />
                      <span className="text-sm text-muted-foreground flex items-center gap-1"><Clock className="h-4 w-4" />Responds in {creator.avgResponseTime}</span>
                      <span className="text-sm text-muted-foreground">{creator.experienceYears} yrs experience</span>
                    </div>
                  </div>
                </div>
              </div>

              <Tabs defaultValue="portfolio" className="space-y-6">
                <TabsList className="bg-card shadow-card w-full justify-start rounded-2xl p-1.5 h-auto flex-wrap">
                  <TabsTrigger value="portfolio" className="rounded-xl">Portfolio</TabsTrigger>
                  <TabsTrigger value="about" className="rounded-xl">About</TabsTrigger>
                  <TabsTrigger value="services" className="rounded-xl">Services</TabsTrigger>
                  <TabsTrigger value="reviews" className="rounded-xl">Reviews</TabsTrigger>
                </TabsList>

                <TabsContent value="portfolio">
                  <div className="columns-2 md:columns-3 gap-4 space-y-4">
                    {mockPortfolio.map((img, i) => (
                      <motion.div key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.1 }}
                        className="rounded-2xl overflow-hidden shadow-card break-inside-avoid">
                        <img src={img} alt={`Portfolio ${i + 1}`} className="w-full object-cover hover:scale-105 transition-transform duration-500" />
                      </motion.div>
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="about">
                  <div className="bg-card rounded-2xl p-6 shadow-card space-y-6">
                    <div>
                      <h3 className="font-heading font-semibold text-lg mb-2">About</h3>
                      <p className="text-muted-foreground leading-relaxed">{creator.bio}</p>
                    </div>
                    <div>
                      <h3 className="font-heading font-semibold text-lg mb-2">Specializations</h3>
                      <div className="flex flex-wrap gap-2">
                        {creator.specializations.map(s => (
                          <span key={s} className="px-3 py-1.5 bg-muted rounded-full text-sm text-muted-foreground">{s}</span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h3 className="font-heading font-semibold text-lg mb-2">Languages</h3>
                      <div className="flex flex-wrap gap-2">
                        {creator.languages.map(l => (
                          <span key={l} className="px-3 py-1.5 bg-accent rounded-full text-sm text-accent-foreground">{l}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="services">
                  <div className="space-y-4">
                    {mockServices.map(service => (
                      <div key={service.id} className="bg-card rounded-2xl p-6 shadow-card flex flex-col sm:flex-row items-start justify-between gap-4">
                        <div>
                          <h3 className="font-heading font-semibold text-lg">{service.title}</h3>
                          <p className="text-muted-foreground text-sm mt-1">{service.description}</p>
                          <span className="text-xs text-muted-foreground mt-2 flex items-center gap-1"><Clock className="h-3 w-3" />{service.duration}</span>
                        </div>
                        <div className="text-right shrink-0">
                          <p className="font-heading font-bold text-xl text-primary">₹{service.price.toLocaleString()}</p>
                          <Button size="sm" className="mt-2 gradient-primary text-primary-foreground">Book Now</Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="reviews">
                  <div className="space-y-4">
                    {mockReviews.map(review => (
                      <div key={review.id} className="bg-card rounded-2xl p-6 shadow-card">
                        <div className="flex items-center gap-3 mb-3">
                          <img src={review.avatar} alt={review.name} className="w-10 h-10 rounded-full object-cover" />
                          <div>
                            <p className="font-medium text-sm">{review.name}</p>
                            <p className="text-xs text-muted-foreground">{review.date}</p>
                          </div>
                          <div className="ml-auto"><StarRating rating={review.rating} size="sm" /></div>
                        </div>
                        <p className="text-muted-foreground text-sm">{review.text}</p>
                      </div>
                    ))}
                  </div>
                </TabsContent>
              </Tabs>
            </div>

            {/* Right: Sidebar */}
            <div className="lg:w-1/3">
              <div className="sticky top-24 space-y-4">
                <div className="bg-card rounded-2xl p-6 shadow-card space-y-4">
                  <PriceRange min={creator.priceRange.min} max={creator.priceRange.max} currency={creator.priceRange.currency as "INR" | "USD"} size="lg" />
                  <Button className="w-full gradient-primary text-primary-foreground h-12 text-base"><MessageCircle className="h-5 w-5 mr-2" />Request Quote</Button>
                  <Button variant="outline" className="w-full h-12 text-base"><Calendar className="h-5 w-5 mr-2" />Check Availability</Button>
                  <div className="flex gap-2">
                    <Button variant="outline" className="flex-1"><Heart className="h-4 w-4 mr-2" />Save</Button>
                    <Button variant="outline" className="flex-1"><Share2 className="h-4 w-4 mr-2" />Share</Button>
                  </div>
                </div>

                <div className="bg-card rounded-2xl p-6 shadow-card">
                  <h3 className="font-heading font-semibold mb-4">Quick Stats</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-3 bg-muted rounded-xl"><p className="font-heading font-bold text-lg">{creator.responseRate}%</p><p className="text-xs text-muted-foreground">Response Rate</p></div>
                    <div className="text-center p-3 bg-muted rounded-xl"><p className="font-heading font-bold text-lg">{creator.reviewCount}</p><p className="text-xs text-muted-foreground">Reviews</p></div>
                    <div className="text-center p-3 bg-muted rounded-xl"><p className="font-heading font-bold text-lg">{creator.experienceYears}yr</p><p className="text-xs text-muted-foreground">Experience</p></div>
                    <div className="text-center p-3 bg-muted rounded-xl"><p className="font-heading font-bold text-lg">#{creator.cityRank}</p><p className="text-xs text-muted-foreground">City Rank</p></div>
                  </div>
                </div>

                {creator.socialLinks && (
                  <div className="bg-card rounded-2xl p-6 shadow-card">
                    <h3 className="font-heading font-semibold mb-4">Social</h3>
                    <div className="space-y-2">
                      {creator.socialLinks.instagram && <a href={`https://instagram.com/${creator.socialLinks.instagram}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted transition-colors text-sm"><Instagram className="h-4 w-4 text-primary" />@{creator.socialLinks.instagram}</a>}
                      {creator.socialLinks.youtube && <a href={`https://youtube.com/${creator.socialLinks.youtube}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted transition-colors text-sm"><Youtube className="h-4 w-4 text-destructive" />{creator.socialLinks.youtube}</a>}
                      {creator.socialLinks.website && <a href={creator.socialLinks.website} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted transition-colors text-sm"><Globe className="h-4 w-4 text-secondary" />{creator.socialLinks.website}</a>}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default CreatorProfile;
