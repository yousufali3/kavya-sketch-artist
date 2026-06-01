import { motion } from 'motion/react';
import { ArrowRight, ChevronDown } from 'lucide-react';

interface HeroProps {
  onCommissionClick: () => void;
  onViewPortfolioClick: () => void;
}

export default function Hero({ onCommissionClick, onViewPortfolioClick }: HeroProps) {
  // We reference the generated hero image
  const heroImage = "/src/assets/images/hand_sketching_hero_1780275706684.png";

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 20,
      },
    },
  };

  return (
    <section id="home" className="relative min-h-screen bg-brand-cream overflow-hidden flex items-center pt-20">
      {/* Background Graphic Lines / Elegant texture */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 w-full py-12 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* Left Column (Content) */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-6 z-10 space-y-8"
        >
          {/* Tag */}
          <motion.div variants={itemVariants} className="flex items-center space-x-3">
            <span className="w-8 h-[1px] bg-brand-accent"></span>
            <span className="sans-body text-xs font-semibold tracking-[0.25em] uppercase text-brand-accent">
              Pencil & Charcoal Artist
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1 variants={itemVariants} className="font-serif text-5xl sm:text-6xl lg:text-7xl font-light text-brand-charcoal tracking-tight leading-[1.05]">
            Art in <br />
            <span className="italic font-serif font-light text-neutral-800">Every</span> <br />
            <span className="text-brand-accent font-normal relative inline-block after:absolute after:-bottom-2 after:left-0 after:w-full after:h-[3px] after:bg-brand-accent/30">
              Stroke
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p variants={itemVariants} className="sans-body text-neutral-600 text-base sm:text-lg font-light leading-relaxed max-w-xl">
            Transforming fleeting moments into timeless pencil and charcoal artworks. Each piece is a meditation on light, shadow, and the beauty of human expression.
          </motion.p>

          {/* Buttons */}
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
            <button
              onClick={onViewPortfolioClick}
              className="sans-body group flex items-center justify-center space-x-3 bg-brand-charcoal text-white px-7 py-4 select-none rounded-sm font-semibold tracking-wider hover:bg-neutral-800 transition-all cursor-pointer duration-300 transform active:scale-95"
            >
              <span>View Portfolio</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-300" />
            </button>

            <button
              onClick={onCommissionClick}
              className="sans-body flex items-center justify-center border border-neutral-300 hover:border-brand-accent px-7 py-4 select-none rounded-sm text-neutral-700 hover:text-brand-charcoal hover:bg-white/50 transition-all font-semibold tracking-wider cursor-pointer duration-300"
            >
              Commission Art
            </button>
          </motion.div>

          {/* Stats Badges */}
          <motion.div variants={itemVariants} className="grid grid-cols-3 gap-6 pt-10 border-t border-brand-accent/20">
            <div>
              <h3 className="font-serif text-3xl sm:text-4xl text-brand-charcoal font-medium">500+</h3>
              <p className="sans-body text-[10px] sm:text-xs tracking-widest uppercase text-neutral-500 mt-1">Artworks</p>
            </div>
            <div>
              <h3 className="font-serif text-3xl sm:text-4xl text-brand-charcoal font-medium">12+</h3>
              <p className="sans-body text-[10px] sm:text-xs tracking-widest uppercase text-neutral-500 mt-1">Years</p>
            </div>
            <div>
              <h3 className="font-serif text-3xl sm:text-4xl text-brand-charcoal font-medium">200+</h3>
              <p className="sans-body text-[10px] sm:text-xs tracking-widest uppercase text-neutral-500 mt-1">Clients</p>
            </div>
          </motion.div>
        </motion.div>

        {/* Right Column (Visual asset & overlapping design) */}
        <div className="lg:col-span-6 relative flex justify-center items-center">
          {/* Ambient colored background blur circle */}
          <div className="absolute -inset-10 bg-brand-accent/10 rounded-full filter blur-3xl opacity-60 mix-blend-multiply pointer-events-none"></div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95, x: 20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ type: 'spring', stiffness: 50, damping: 20, delay: 0.4 }}
            className="relative w-full aspect-video sm:aspect-square max-w-[500px] bg-brand-card shadow-2xl overflow-hidden rounded-md border-8 border-white group"
          >
            <img
              src={heroImage}
              alt="Kavya sketching fine charcoal art"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover grayscale opacity-90 group-hover:scale-105 group-hover:grayscale-0 transition-all duration-[2000ms]"
            />
            
            {/* Absolute overlay elements */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
            <div className="absolute bottom-4 left-4 right-4 bg-brand-cream/90 backdrop-blur-sm p-4 border border-brand-accent/20 rounded shadow-lg flex items-center justify-between">
              <div>
                <p className="font-serif text-sm font-semibold text-brand-charcoal">"The Creation Process"</p>
                <p className="sans-body text-[10px] text-neutral-500">Live graphite work on heavy grain</p>
              </div>
              <span className="mono-details text-[10px] text-brand-accent font-semibold tracking-wider uppercase">Active Session</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Down Chevron / Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center space-y-1">
        <span className="sans-body text-[9px] tracking-[0.25em] uppercase text-neutral-400 font-medium select-none">
          Scroll Down
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
          className="text-brand-accent"
        >
          <ChevronDown className="w-4 h-4 cursor-pointer" onClick={() => {
            const el = document.getElementById('about');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }} />
        </motion.div>
      </div>
    </section>
  );
}
