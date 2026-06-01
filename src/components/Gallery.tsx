import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Search, X, Maximize2, ArrowRight } from 'lucide-react';
import { Artwork } from '../types';

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [likedArtworks, setLikedArtworks] = useState<Record<string, boolean>>({});
  const [showAll, setShowAll] = useState(false);

  // Load liked states from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem('kavya_liked_artworks');
      if (saved) {
        setLikedArtworks(JSON.parse(saved));
      }
    } catch (e) {
      console.error("Could not load liked artworks state", e);
    }
  }, []);

  const toggleLike = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const newLiked = { ...likedArtworks, [id]: !likedArtworks[id] };
    setLikedArtworks(newLiked);
    try {
      localStorage.setItem('kavya_liked_artworks', JSON.stringify(newLiked));
    } catch (_) {}
  };

  const initialArtworks: Artwork[] = [
    {
      id: '1',
      title: 'Ethereal Gaze',
      medium: 'Graphite on Paper',
      dimensions: '16x20"',
      category: 'portraits',
      image: '/src/assets/images/ethereal_gaze_1780275736906.png',
      likes: 124,
      featured: true
    },
    {
      id: '2',
      title: 'Charcoal Study III',
      medium: 'Charcoal on Paper',
      dimensions: '18x24"',
      category: 'portraits',
      image: '/src/assets/images/couple_sketch_1780275825059.png',
      likes: 98,
      featured: true
    },
    {
      id: '3',
      title: 'Window to the Soul',
      medium: 'Graphite & Charcoal',
      dimensions: '12x12"',
      category: 'portraits',
      image: '/src/assets/images/eye_window_soul_1780275752386.png',
      likes: 187,
      featured: true
    },
    {
      id: '4',
      title: 'Metamorphosis',
      medium: 'Pencil on Paper',
      dimensions: '14x18"',
      category: 'wildlife',
      image: '/src/assets/images/metamorphosis_sketch_1780275773330.png',
      likes: 142,
      featured: true
    },
    // Extra artwork items for filtering / full gallery block
    {
      id: '5',
      title: 'The Silent Wolf',
      medium: 'Graphite on Heavy Grain Textures',
      dimensions: '16x20"',
      category: 'wildlife',
      image: '/src/assets/images/wolf_sketch_1780275794808.png',
      likes: 215,
      featured: false
    },
    {
      id: '6',
      title: 'European Alleyways',
      medium: 'Fine Line Ink & Marker Wash',
      dimensions: '14x20"',
      category: 'architecture',
      image: '/src/assets/images/architecture_sketch_1780275809960.png',
      likes: 93,
      featured: false
    },
    {
      id: '7',
      title: 'Ancient Pillars Study',
      medium: 'Charcoal & White Chalk on Tinted Card',
      dimensions: '18x24"',
      category: 'architecture',
      image: 'https://images.unsplash.com/photo-1673205540481-ffdc17ef6c47?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D?auto=format&fit=crop&q=80&w=800',
      likes: 110,
      featured: false
    },
    {
      id: '8',
      title: 'Mist Over Himalayan Peaks',
      medium: 'Graphite and Smudge Brush',
      dimensions: '12x12"',
      category: 'landscapes',
      image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=800',
      likes: 254,
      featured: false
    },
    {
      id: '9',
      title: 'The Solitary Path',
      medium: 'Soft Charcoal & Blend',
      dimensions: '16x16"',
      category: 'landscapes',
      image: 'https://images.unsplash.com/photo-1426604966848-d7adac402bff?auto=format&fit=crop&q=80&w=800',
      likes: 168,
      featured: false
    }
  ];

  const categoryCounts = {
    portraits: 48,
    landscapes: 23,
    wildlife: 15,
    architecture: 19
  };

  const filteredArtworks = initialArtworks.filter(art => {
    // Show only featured ones in initial view if not showAll
    const featureFilter = showAll ? true : art.featured;
    const categoryFilter = selectedCategory === 'all' ? true : art.category === selectedCategory;
    return featureFilter && categoryFilter;
  });

  const currentLightboxItem = lightboxIndex !== null ? filteredArtworks[lightboxIndex] : null;

  const handleNextLightbox = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % filteredArtworks.length);
    }
  };

  const handlePrevLightbox = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex - 1 + filteredArtworks.length) % filteredArtworks.length);
    }
  };

  return (
    <div id="portfolio">
      {/* SECTION 3: Featured Collections */}
      <section className="py-24 bg-brand-cream border-t border-brand-accent/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <span className="p-1 px-3 bg-brand-accent/10 rounded-full sans-body text-[10px] font-semibold tracking-[0.25em] uppercase text-brand-accent">
              Selected Works
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl font-light text-brand-charcoal tracking-tight leading-tight">
              Featured Collections
            </h2>
            <p className="sans-body text-neutral-600 font-light text-sm sm:text-base leading-relaxed">
              A curated selection of recent pencil and charcoal artworks, each piece representing hours of meticulous craftsmanship.
            </p>
          </div>

          {/* Grid Layout of Collections */}
          <motion.div 
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredArtworks.map((art, index) => {
                const isLiked = likedArtworks[art.id] || false;
                return (
                  <motion.div
                    key={art.id}
                    layout
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.5 }}
                    onClick={() => setLightboxIndex(index)}
                    className="group cursor-pointer"
                  >
                    {/* Image Block */}
                    <div className="aspect-[4/5] bg-white border border-neutral-200 shadow-sm overflow-hidden relative p-3 rounded rounded-sm transition-transform duration-500 group-hover:-translate-y-1">
                      <div className="w-full h-full overflow-hidden relative rounded-xs">
                        <img
                          src={art.image}
                          alt={art.title}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                        />
                        
                        {/* Hover Overlay Icons */}
                        <div className="absolute inset-0 bg-brand-charcoal/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-3">
                          <button 
                            className="bg-white text-brand-charcoal p-2.5 rounded-full shadow hover:scale-110 active:scale-95 transition-transform"
                            onClick={(e) => {
                              e.stopPropagation();
                              setLightboxIndex(index);
                            }}
                          >
                            <Maximize2 className="w-4 h-4" />
                          </button>
                          <button 
                            className={`p-2.5 rounded-full shadow hover:scale-110 active:scale-95 transition-transform ${
                              isLiked ? 'bg-red-50 text-red-500' : 'bg-white text-brand-charcoal hover:text-red-500'
                            }`}
                            onClick={(e) => toggleLike(art.id, e)}
                          >
                            <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Metadata */}
                    <div className="mt-4 flex justify-between items-start">
                      <div>
                        <h4 className="font-serif text-lg font-medium text-brand-charcoal tracking-tight">
                          {art.title}
                        </h4>
                        <p className="sans-body text-xs text-neutral-500 mt-0.5">
                          {art.medium} • {art.dimensions}
                        </p>
                      </div>
                      <div className="flex items-center space-x-1 text-xs text-neutral-400 group-hover:text-red-500/80 transition-colors">
                        <Heart className={`w-3.5 h-3.5 ${isLiked ? 'fill-red-500 text-red-500' : ''}`} />
                        <span className="font-sans font-medium">{art.likes + (isLiked ? 1 : 0)}</span>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>

          <div className="text-center mt-12">
            <button
              onClick={() => setShowAll(!showAll)}
              className="sans-body group inline-flex items-center space-x-3 bg-brand-charcoal text-white px-7 py-3.5 rounded-sm font-semibold tracking-wider hover:bg-neutral-800 transition-all cursor-pointer duration-300"
            >
              <span>{showAll ? "View Less Collections" : "View All Works"}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 4: Browse by Category */}
      <section className="py-24 bg-brand-charcoal text-white relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <span className="p-1 px-3 bg-brand-accent/20 rounded-full sans-body text-[10px] font-semibold tracking-[0.25em] uppercase text-brand-accent">
              Explore
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl font-light text-white tracking-tight leading-tight">
              Browse by Category
            </h2>
            <p className="sans-body text-neutral-400 font-light text-sm sm:text-base leading-relaxed">
              Discover artworks organized by subject and style. Click on clean filters below to see matching art collections.
            </p>
          </div>

          {/* Categories Horizontal Selector / Carousel Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {(['portraits', 'landscapes', 'wildlife', 'architecture'] as const).map((cat) => {
              const count = categoryCounts[cat];
              const isSelected = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => {
                    setSelectedCategory(isSelected && showAll ? 'all' : cat);
                    setShowAll(true);
                    // scroll portfolio into view so filtering is visible
                    const el = document.getElementById('portfolio');
                    if (el) {
                      el.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  className={`p-8 rounded border text-left flex flex-col justify-between aspect-video transition-all duration-300 group cursor-pointer ${
                    isSelected && showAll
                      ? 'border-brand-accent bg-brand-accent/15'
                      : 'border-white/10 hover:border-brand-accent/50 hover:bg-white/5'
                  }`}
                >
                  <span className="mono-details text-[10px] tracking-widest uppercase text-neutral-400">
                    Art category
                  </span>
                  <div>
                    <h4 className="font-serif text-2xl font-light capitalize text-white mb-1 group-hover:text-brand-accent transition-colors">
                      {cat}
                    </h4>
                    <p className="sans-body text-xs text-brand-accent font-medium">
                      {count} artworks
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Filter toggle resets for simplicity */}
          {selectedCategory !== 'all' && (
            <div className="text-center mt-8">
              <button
                onClick={() => {
                  setSelectedCategory('all');
                  setShowAll(false);
                }}
                className="sans-body text-xs font-semibold uppercase tracking-[0.2em] text-neutral-400 hover:text-white underline cursor-pointer"
              >
                Clear Filters / Reset to Featured
              </button>
            </div>
          )}
        </div>
      </section>

      {/* LIGHTBOX MODAL */}
      <AnimatePresence>
        {lightboxIndex !== null && currentLightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-neutral-950/95 z-50 flex items-center justify-center p-6"
            onClick={() => setLightboxIndex(null)}
          >
            <button
              onClick={() => setLightboxIndex(null)}
              className="absolute top-6 right-6 text-white hover:text-brand-accent cursor-pointer bg-neutral-900 duration-300 p-2 rounded-full h-11 w-11 flex items-center justify-center border border-white/10"
              aria-label="Close Lightbox"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Left Nav Arrow */}
            <button
              onClick={handlePrevLightbox}
              className="absolute left-4 md:left-8 text-white hover:text-brand-accent cursor-pointer bg-neutral-900/50 p-3 rounded-full hover:bg-neutral-900"
              aria-label="Previous Artwork"
            >
              <X className="w-5 h-5 rotate-45 transform hidden" />
              <span className="font-mono text-xl mr-1">&lt;</span>
            </button>

            {/* Right Nav Arrow */}
            <button
              onClick={handleNextLightbox}
              className="absolute right-4 md:right-8 text-white hover:text-brand-accent cursor-pointer bg-neutral-900/50 p-3 rounded-full hover:bg-neutral-900"
              aria-label="Next Artwork"
            >
              <span className="font-mono text-xl ml-1">&gt;</span>
            </button>

            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full flex flex-col md:flex-row bg-neutral-900 border border-white/10 rounded overflow-hidden shadow-2xl"
            >
              {/* Image box */}
              <div className="flex-1 max-h-[70vh] flex items-center justify-center bg-black/50 p-4">
                <img
                  src={currentLightboxItem.image}
                  alt={currentLightboxItem.title}
                  referrerPolicy="no-referrer"
                  className="max-h-[60vh] max-w-full object-contain"
                />
              </div>

              {/* Details column */}
              <div className="w-full md:w-80 bg-neutral-900 p-8 flex flex-col justify-between tracking-wide">
                <div className="space-y-6">
                  <span className="px-2 py-0.5 bg-brand-accent/20 rounded-full text-brand-accent text-[9px] font-semibold tracking-wider uppercase inline-block">
                    {currentLightboxItem.category}
                  </span>
                  
                  <div className="space-y-2">
                    <h3 className="font-serif text-2xl font-light text-white leading-tight">
                      {currentLightboxItem.title}
                    </h3>
                    <p className="sans-body text-xs text-neutral-400">
                      {currentLightboxItem.medium}
                    </p>
                  </div>

                  <div className="border-t border-white/10 pt-4 space-y-3">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-neutral-500 uppercase tracking-widest text-[9px] font-semibold">Dimensions</span>
                      <span className="text-white font-mono">{currentLightboxItem.dimensions}</span>
                    </div>
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-neutral-500 uppercase tracking-widest text-[9px] font-semibold">Availability</span>
                      <span className="text-amber-100 italic bg-amber-500/10 p-1 px-2 rounded">Original Collected</span>
                    </div>
                  </div>
                </div>

                <div className="border-t border-white/10 pt-6 mt-6 flex items-center justify-between">
                  <button
                    onClick={(e) => toggleLike(currentLightboxItem.id, e)}
                    className={`flex items-center space-x-2 text-xs font-semibold py-2 px-4 rounded-sm border transition-colors ${
                      likedArtworks[currentLightboxItem.id]
                        ? 'border-red-500/30 bg-red-500/10 text-red-400'
                        : 'border-white/15 hover:border-white/30 text-white'
                    }`}
                  >
                    <Heart className={`w-4 h-4 ${likedArtworks[currentLightboxItem.id] ? 'fill-current text-red-500' : ''}`} />
                    <span>{likedArtworks[currentLightboxItem.id] ? 'Liked' : 'Like'}</span>
                  </button>

                  <a
                    href="#commissions"
                    onClick={() => setLightboxIndex(null)}
                    className="sans-body text-xs font-semibold uppercase tracking-wider text-brand-accent hover:text-white transition-colors duration-300"
                  >
                    Commission Similar
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
