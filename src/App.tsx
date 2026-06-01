/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Gallery from './components/Gallery';
import Commissions from './components/Commissions';
import Testimonials from './components/Testimonials';
import InstagramGrid from './components/InstagramGrid';
import ContactForm, { ContactCTA } from './components/ContactForm';
import Footer from './components/Footer';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, X, BookOpen, Quote } from 'lucide-react';

export default function App() {
  const [contactOpen, setContactOpen] = useState(false);
  const [selectedPreset, setSelectedPreset] = useState<string>('');
  const [selectedPresetPrice, setSelectedPresetPrice] = useState<number | undefined>(undefined);
  const [bioOpen, setBioOpen] = useState(false);

  const triggerContactForm = (subject = '', price?: number) => {
    setSelectedPreset(subject);
    setSelectedPresetPrice(price);
    setContactOpen(true);
  };

  const handleScrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-brand-cream text-brand-charcoal min-h-screen selection:bg-brand-accent selection:text-white relative">
      
      {/* Sticky Glass Header */}
      <Header onContactClick={() => triggerContactForm('General Consultation Portfolio Query')} />

      {/* Hero section */}
      <Hero
        onCommissionClick={() => triggerContactForm('Custom Commission Initial Brief')}
        onViewPortfolioClick={() => handleScrollToSection('portfolio')}
      />

      {/* About The Artist segment */}
      <About onStoryToggle={() => setBioOpen(true)} />

      {/* Portfolio Gallery Segments */}
      <Gallery />

      {/* Commissions Standard Tiers & Pricing Calculators */}
      <Commissions onStartCommission={(tierName, calculatedPrice) => triggerContactForm(tierName, calculatedPrice)} />

      {/* Reviews and feedbacks additions */}
      <Testimonials />

      {/* Behind the Scenes Instagram collection */}
      <InstagramGrid />

      {/* Pre-footer Call to Action layout banner */}
      <ContactCTA onContactClick={() => triggerContactForm('General Enquiry')} />

      {/* Main Footer navigation blocks */}
      <Footer />

      {/* INTERACTIVE FULL BIO STORY OVERLAY MODAL */}
      <AnimatePresence>
        {bioOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-neutral-950/75 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative max-w-2xl w-full bg-brand-cream border border-brand-accent/20 rounded-lg p-8 md:p-10 shadow-2xl overflow-y-auto max-h-[85vh] space-y-6"
            >
              <button
                onClick={() => setBioOpen(false)}
                className="absolute top-6 right-6 text-brand-charcoal hover:text-brand-accent transition-colors cursor-pointer"
                aria-label="Close Biography"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="space-y-4 text-center">
                <BookOpen className="w-8 h-8 text-brand-accent mx-auto" />
                <span className="mono-details text-[10px] tracking-widest uppercase text-brand-accent block">The Full Biography</span>
                <h3 className="font-serif text-3xl sm:text-4xl font-light text-brand-charcoal">The Graphite Chronicle</h3>
                <div className="w-16 h-[2px] bg-brand-accent mx-auto"></div>
              </div>

              <div className="sans-body text-neutral-600 font-light text-base leading-relaxed space-y-5">
                <p>
                  My name is Kavya Sharma. Born and raised amidst the majestic stone palaces, pink ramparts, and desert sunrises of Rajasthan, India, my childhood was colored by stories of history and architecture. Yet, while other students experimented with watercolors and gouache, I was permanently captivated by the range of light and depth hidden inside a simple piece of raw willow charcoal.
                </p>
                <p>
                  To me, monochrome drawing was not a lack of color—it was the distillation of form. Without the distraction of color, the focus becomes the direct contrast of light, texturing, weight, and pure emotion. 
                </p>
                <p>
                  Over the past 12 years, I have trained across traditional art academies, working under master artists to hone drawing precision. I spent years perfecting how graphite particles settle into textured grain paper. Whether I am drafting a small five-inch sketch of an eye, or executing a massive five-foot architectural study, the devotion remains unchanged: each stroke must connect human sentiment to paper.
                </p>
                
                {/* Quote block */}
                <div className="relative bg-white border border-brand-accent/20 p-6 rounded italic font-serif text-brand-charcoal text-center">
                  <Quote className="w-8 h-8 text-brand-accent/25 absolute -top-4 left-4" />
                  "A pencil sketch is an honest declaration. You can see the speed of the artist's hand, the heavy pressure of uncertainty, and the gentle touch of detail."
                </div>

                <p>
                  Today, my artworks live in the homes of collectors from Mumbai to Munich. When I work on custom commissions, I treat your reference photo not just as a visual guide, but as a chest of memories that deserves to be commemorated in silver, steel, and carbon graphite.
                </p>
              </div>

              <div className="pt-6 border-t border-brand-accent/15 flex flex-col sm:flex-row items-center justify-between gap-4">
                <p className="sans-body text-xs text-neutral-400 font-light">• Jaipur, India</p>
                <button
                  onClick={() => {
                    setBioOpen(false);
                    triggerContactForm('Commission query from full biography reading');
                  }}
                  className="sans-body bg-brand-charcoal hover:bg-neutral-800 text-white font-bold uppercase text-xs tracking-wider px-6 py-3.5 rounded-sm duration-300 transition-colors"
                >
                  Commission a custom sketch
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Sliding Client Commission form drawer */}
      <ContactForm
        isOpen={contactOpen}
        onClose={() => setContactOpen(false)}
        presetSubject={selectedPreset}
        presetPrice={selectedPresetPrice}
      />

    </div>
  );
}

