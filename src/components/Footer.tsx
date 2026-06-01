import { Instagram, Youtube, Twitter, Mail, ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="bg-[#121212] text-white pt-20 pb-8 border-t border-white/5 font-sans relative">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
        
        {/* Col 1: Brand Info (6 Columns on md) */}
        <div className="md:col-span-4 space-y-6">
          <div className="flex flex-col justify-center">
            <span className="font-serif text-3xl font-bold tracking-tight text-white leading-none">
              Kavya<span className="text-brand-accent">.</span>
            </span>
            <span className="text-[10px] tracking-[0.25em] uppercase text-neutral-400 font-medium mt-1.5 font-sans">
              Sketch Artist
            </span>
          </div>

          <p className="sans-body text-sm text-neutral-400 font-light leading-relaxed max-w-sm">
            Transforming emotions into timeless pencil and charcoal artworks. Every stroke tells a story, every shade captures a feeling.
          </p>

          <div className="flex items-center space-x-4 text-neutral-400">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-brand-accent transition-colors duration-300" aria-label="Instagram">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="https://youtube.com" target="_blank" rel="noreferrer" className="hover:text-brand-accent transition-colors duration-300" aria-label="YouTube">
              <Youtube className="w-5 h-5" />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="hover:text-brand-accent transition-colors duration-300" aria-label="Twitter">
              <Twitter className="w-5 h-5" />
            </a>
            <a href="mailto:contact@kavyasharma.art" className="hover:text-brand-accent transition-colors duration-300" aria-label="Email">
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Space Col */}
        <div className="hidden md:block md:col-span-2"></div>

        {/* Col 2: Navigate links */}
        <div className="md:col-span-3 space-y-4">
          <h4 className="mono-details text-xs font-semibold uppercase tracking-[0.2em] text-neutral-400">
            Navigate
          </h4>
          <ul className="space-y-2.5 text-sm font-light text-neutral-300">
            <li>
              <button onClick={() => document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-brand-accent transition-colors duration-300 cursor-pointer text-left">
                Portfolio
              </button>
            </li>
            <li>
              <button onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-brand-accent transition-colors duration-300 cursor-pointer text-left">
                About
              </button>
            </li>
            <li>
              <button onClick={() => document.getElementById('commissions')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-brand-accent transition-colors duration-300 cursor-pointer text-left">
                Commissions
              </button>
            </li>
            <li>
              <button onClick={() => document.getElementById('testimonials')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-brand-accent transition-colors duration-300 cursor-pointer text-left">
                Testimonials
              </button>
            </li>
          </ul>
        </div>

        {/* Col 3: Categories links */}
        <div className="md:col-span-3 space-y-4">
          <h4 className="mono-details text-xs font-semibold uppercase tracking-[0.2em] text-neutral-400">
            Categories
          </h4>
          <ul className="space-y-2.5 text-sm font-light text-neutral-300">
            <li>
              <span className="text-neutral-300 hover:text-brand-accent cursor-pointer transition-colors block">Portraits</span>
            </li>
            <li>
              <span className="text-neutral-300 hover:text-brand-accent cursor-pointer transition-colors block">Landscapes</span>
            </li>
            <li>
              <span className="text-neutral-300 hover:text-brand-accent cursor-pointer transition-colors block">Wildlife</span>
            </li>
            <li>
              <span className="text-neutral-300 hover:text-brand-accent cursor-pointer transition-colors block">Architecture</span>
            </li>
            <li>
              <span className="text-neutral-300 hover:text-brand-accent cursor-pointer transition-colors block">Figurative</span>
            </li>
            <li>
              <span className="text-neutral-300 hover:text-brand-accent cursor-pointer transition-colors block">Custom Work</span>
            </li>
          </ul>
        </div>

      </div>

      {/* Underline bottom */}
      <div className="max-w-7xl mx-auto px-6 border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-xs text-neutral-500 font-light text-center sm:text-left">
          © 2026 Kavya Sharma Art. All rights reserved.
        </p>
        
        {/* Back to top bullet button */}
        <button
          onClick={scrollToTop}
          className="p-2.5 bg-neutral-900 border border-white/10 rounded-full hover:bg-brand-accent hover:text-black hover:border-brand-accent duration-300 cursor-pointer text-neutral-400"
          aria-label="Back to Top"
        >
          <ArrowUp className="w-4 h-4" />
        </button>

        <p className="text-xs text-brand-accent/80 tracking-wide font-light text-center sm:text-right italic">
          Crafted with passion & pencil graphite
        </p>
      </div>
    </footer>
  );
}
