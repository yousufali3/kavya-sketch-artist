import { motion } from 'motion/react';
import { Sparkles, Clock, Award, Star, ArrowUpRight } from 'lucide-react';

interface AboutProps {
  onStoryToggle: () => void;
}

export default function About({ onStoryToggle }: AboutProps) {
  const artistImage = "/src/assets/images/ChatGPT Image Jun 1, 2026, 07_20_47 AM.png";

  const cards = [
    {
      icon: Sparkles,
      title: "Graphite & Charcoal",
      subtitle: "Premium materials"
    },
    {
      icon: Clock,
      title: "40-80 Hours",
      subtitle: "Per artwork"
    },
    {
      icon: Award,
      title: "Award Winning",
      subtitle: "Recognized artist"
    },
    {
      icon: Star,
      title: "5.0 Rating",
      subtitle: "Client satisfaction"
    }
  ];

  return (
    <section id="about" className="py-24 bg-brand-cream border-t border-brand-accent/10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-12 items-center">
        
        {/* Left Column (Image overlay) */}
        <div className="lg:col-span-5 relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Double Frame Effect */}
            <div className="absolute -top-4 -left-4 w-full h-full border border-brand-accent rounded-md z-0 pointer-events-none"></div>
            <div className="relative bg-white p-4 shadow-xl rounded z-10 border border-brand-accent/20">
              <div className="aspect-[3/4] relative overflow-hidden rounded bg-neutral-100">
                <img
                  src={artistImage}
                  alt="Kavya at work in her studio"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover grayscale opacity-[0.93] hover:scale-105 hover:grayscale-0 transition-all duration-[1200ms]"
                />
              </div>
            </div>

            {/* Small Floating Card */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="absolute -bottom-6 -right-6 bg-white p-5 rounded-lg shadow-lg border border-brand-accent/20 z-20 hidden sm:block max-w-[200px]"
            >
              <p className="font-serif italic text-brand-charcoal text-base">"A simple piece of charcoal holds a universe of emotions."</p>
              <div className="border-t border-neutral-100 mt-2 pt-1">
                <p className="sans-body text-[10px] text-neutral-500 font-medium">— Kavya S.</p>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Right Column (Text and grid) */}
        <div className="lg:col-span-7 space-y-10">
          <div className="space-y-4">
            <span className="p-1 px-3 bg-brand-accent/10 rounded-full sans-body text-[10px] font-semibold tracking-[0.25em] uppercase text-brand-accent">
              The Artist
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl font-light text-brand-charcoal tracking-tight leading-tight">
              Where Pencil <br /> Meets <span className="italic font-light text-neutral-800">Passion</span>
            </h2>
          </div>

          <div className="sans-body text-neutral-600 font-light space-y-6 text-base sm:text-lg leading-relaxed">
            <p>
              With over a decade of dedication to the art of pencil and charcoal sketching, I create pieces that capture not just likeness, but the very essence of my subjects. Each artwork is a journey from the delicate trace of a graphite tip to the bold expression of hand-rubbed charcoal density.
            </p>
            <p>
              Based in India, my work has been featured in exhibitions across the country and collected by art enthusiasts worldwide. I believe that inside the silent friction of graphite on heavy paper holds infinite parameters for human expression.
            </p>
          </div>

          {/* Badges Grid */}
          <div className="grid grid-cols-2 gap-4">
            {cards.map((card, idx) => {
              const IconComp = card.icon;
              return (
                <div
                  key={idx}
                  className="bg-brand-card p-4 rounded border border-brand-accent/15 flex items-start space-x-3 group hover:border-brand-accent transition-all duration-300"
                >
                  <div className="p-2 bg-brand-accent/10 rounded-sm text-brand-accent group-hover:bg-brand-charcoal group-hover:text-white transition-colors duration-300">
                    <IconComp className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-serif text-base text-brand-charcoal font-medium leading-none">
                      {card.title}
                    </h4>
                    <p className="sans-body text-xs text-neutral-500 mt-1">
                      {card.subtitle}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div>
            <button
              onClick={onStoryToggle}
              className="sans-body group inline-flex items-center space-x-2 text-xs font-semibold tracking-[0.25em] uppercase text-brand-charcoal hover:text-brand-accent transition-colors duration-300 cursor-pointer"
            >
              <span>Read Full Story</span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300 text-brand-accent" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
