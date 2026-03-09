import { useState, useMemo, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Navigation, Star, ArrowRight } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CategoryPill } from "@/components/shared/CategoryPill";
import { VerifiedBadge } from "@/components/shared/VerifiedBadge";
import { Button } from "@/components/ui/button";
import { mockCreators } from "@/data/mockData";

// Leaflet Imports
import { MapContainer, TileLayer, Marker, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Fix for default marker icons
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Fix Patna Center
const PATNA_CENTER: [number, number] = [25.605, 85.135];

// Smooth Map Centering Component
function ChangeView({ center }: { center: [number, number] }) {
  const map = useMap();
  useEffect(() => {
    map.setView(center, 13, { animate: true, duration: 1.2 });
  }, [center, map]);
  return null;
}

export default function ExploreMap() {
  const navigate = useNavigate();
  const [activeCreatorId, setActiveCreatorId] = useState<string | null>(null);

  // Map creators to different locations IN PATNA ONLY
  const patnaCreators = useMemo(() => {
    // Real coordinates for different areas in Patna
    const patnaLocations = [
      { area: "Boring Road", lat: 25.609, lng: 85.118 },
      { area: "Kankarbagh", lat: 25.599, lng: 85.149 },
      { area: "Gandhi Maidan", lat: 25.618, lng: 85.144 },
      { area: "Patliputra", lat: 25.620, lng: 85.105 },
      { area: "Rajendra Nagar", lat: 25.603, lng: 85.158 },
      { area: "Frazer Road", lat: 25.605, lng: 85.138 },
      { area: "Danapur", lat: 25.630, lng: 85.050 },
      { area: "Phulwari Sharif", lat: 25.578, lng: 85.080 }
    ];

    // For demonstration, we are taking the first 8 creators and forcing them into Patna locations
    return mockCreators.slice(0, 8).map((creator, index) => ({
      ...creator,
      city: "Patna", // Override city to Patna
      localArea: patnaLocations[index].area, // Add specific area name
      lat: patnaLocations[index].lat,
      lng: patnaLocations[index].lng,
    }));
  }, []);

  const activeCreator = patnaCreators.find(c => c.id === activeCreatorId);

  // Custom Avatar Marker
  const createCustomIcon = (avatarUrl: string, isActive: boolean) => {
    return L.divIcon({
      className: "custom-avatar-marker bg-transparent border-0",
      html: `
        <div style="
          width: ${isActive ? '56px' : '44px'}; 
          height: ${isActive ? '56px' : '44px'}; 
          border-radius: 50%; 
          overflow: hidden; 
          border: 3px solid ${isActive ? '#ef4444' : '#ffffff'}; 
          box-shadow: 0 4px 15px rgba(0,0,0,0.3); 
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          background-color: white;
          ${isActive ? 'animation: pulse 2s infinite;' : ''}
        ">
          <img src="${avatarUrl}" style="width: 100%; height: 100%; object-fit: cover;" />
        </div>
      `,
      iconSize: isActive ? [56, 56] : [44, 44],
      iconAnchor: isActive ? [28, 28] : [22, 22],
    });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 bg-muted/10">
        <section className="py-8 md:py-12">
          <div className="container flex flex-col lg:flex-row gap-8">
            
            {/* Left Column: Interactive Map */}
            <div className="w-full lg:w-2/3 flex flex-col gap-5">
              <div>
                <h1 className="font-heading text-3xl md:text-4xl font-bold mb-1">Creators in Patna</h1>
                <p className="text-muted-foreground text-sm md:text-base">Discover top talent across different neighborhoods in your city.</p>
              </div>

              {/* Map Container */}
              <div className="relative w-full h-[500px] md:h-[650px] rounded-3xl overflow-hidden border border-border shadow-lg z-10">
                <MapContainer 
                  center={PATNA_CENTER} 
                  zoom={13} 
                  style={{ height: '100%', width: '100%' }}
                  zoomControl={false}
                >
                  <TileLayer
                    url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                  />
                  
                  {/* Center Map smoothly based on selection */}
                  {activeCreator ? (
                    <ChangeView center={[activeCreator.lat, activeCreator.lng]} />
                  ) : (
                    <ChangeView center={PATNA_CENTER} />
                  )}

                  {/* Render Pins */}
                  {patnaCreators.map((creator) => {
                    const isActive = activeCreatorId === creator.id;
                    return (
                      <Marker 
                        key={creator.id}
                        position={[creator.lat, creator.lng]}
                        icon={createCustomIcon(creator.avatarUrl, isActive)}
                        eventHandlers={{
                          click: () => setActiveCreatorId(isActive ? null : creator.id),
                        }}
                      />
                    );
                  })}
                </MapContainer>
              </div>
            </div>

            {/* Right Column: Details & List */}
            <div className="w-full lg:w-1/3 flex flex-col gap-6">
              
              {/* Highlighted Creator Card */}
              <AnimatePresence mode="wait">
                {activeCreator ? (
                  <motion.div
                    key="active-creator"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.2 }}
                    className="bg-card rounded-3xl p-6 shadow-card border border-primary/20 bg-gradient-to-br from-primary/5 to-transparent relative overflow-hidden"
                  >
                    <div className="flex items-start gap-4 mb-4">
                      <img src={activeCreator.avatarUrl} alt={activeCreator.name} className="w-16 h-16 rounded-2xl object-cover shadow-md" />
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-heading text-xl font-bold leading-tight">{activeCreator.name}</h3>
                          {activeCreator.isVerified && <VerifiedBadge size="sm" />}
                        </div>
                        <p className="text-primary font-medium text-sm flex items-center gap-1 mt-1">
                          <MapPin className="h-3 w-3" /> {activeCreator.localArea}, {activeCreator.city}
                        </p>
                      </div>
                    </div>
                    
                    <p className="text-sm text-foreground mb-4 line-clamp-2">{activeCreator.bio}</p>

                    <div className="flex items-center justify-between mb-6">
                      <CategoryPill category={activeCreator.category} />
                      <div className="flex items-center gap-1 bg-muted px-3 py-1 rounded-full text-sm font-medium">
                        <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                        {activeCreator.rating} ({activeCreator.reviewCount})
                      </div>
                    </div>
                    
                    <Button 
                      className="w-full gradient-primary text-primary-foreground shadow-lg shadow-primary/20 rounded-xl"
                      onClick={() => navigate(`/creator/${activeCreator.id}`)}
                    >
                      View Full Profile <ArrowRight className="h-4 w-4 ml-2" />
                    </Button>
                  </motion.div>
                ) : (
                  <motion.div
                    key="placeholder"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="bg-card/50 border border-dashed border-border rounded-3xl p-8 flex flex-col items-center justify-center text-center h-[260px]"
                  >
                    <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mb-4 text-primary">
                      <Navigation className="h-7 w-7" />
                    </div>
                    <h3 className="font-heading font-semibold text-lg mb-2">Select a Local Creator</h3>
                    <p className="text-muted-foreground text-sm">Click on any profile picture on the map to see their details and location.</p>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Scrollable Local Creator List */}
              <div className="flex-1 bg-card rounded-3xl p-5 shadow-card border border-border/50 flex flex-col min-h-[350px]">
                <div className="flex items-center justify-between mb-4 pb-4 border-b border-border/50">
                  <div>
                    <h3 className="font-heading font-bold text-lg">Top Rated in Patna</h3>
                    <p className="text-xs text-muted-foreground mt-0.5">Local professionals near you</p>
                  </div>
                  <span className="text-xs font-bold px-2.5 py-1 bg-primary/10 text-primary rounded-lg">
                    {patnaCreators.length} Found
                  </span>
                </div>
                
                <div className="space-y-2 overflow-y-auto pr-2 custom-scrollbar flex-1">
                  {patnaCreators.map((creator) => (
                    <div 
                      key={creator.id}
                      onClick={() => setActiveCreatorId(creator.id)}
                      className={`flex items-center gap-3 p-3 rounded-2xl cursor-pointer transition-all border ${
                        activeCreatorId === creator.id 
                          ? "bg-primary/5 border-primary/30 shadow-sm" 
                          : "hover:bg-muted border-transparent"
                      }`}
                    >
                      <img src={creator.avatarUrl} alt={creator.name} className="w-12 h-12 rounded-xl object-cover shrink-0" />
                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-sm truncate text-foreground">{creator.name}</h4>
                        <p className="text-xs text-muted-foreground truncate flex items-center gap-1 mt-0.5">
                          <MapPin className="h-2.5 w-2.5" /> {creator.localArea}
                        </p>
                      </div>
                      <div className="shrink-0 flex flex-col items-end gap-1">
                        <div className="flex items-center gap-1 text-xs font-bold">
                          <Star className="h-3 w-3 text-yellow-500 fill-yellow-500" />
                          {creator.rating}
                        </div>
                        <span className="text-[10px] text-muted-foreground font-medium capitalize">
                          {creator.category.replace('-', ' ')}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}
