import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Instagram, Youtube, Twitter, Mail, Menu, X } from 'lucide-react';

interface HeaderProps {
  onContactClick: () => void;
}

export default function Header({ onContactClick }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Simple scroll spy
      const sections = ['home', 'portfolio', 'about', 'commissions', 'contact'];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120 && rect.bottom >= 120) {
            setActiveSection(section);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of header
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'portfolio', label: 'Portfolio' },
    { id: 'about', label: 'About' },
    { id: 'commissions', label: 'Commissions' },
    { id: 'testimonials', label: 'Reviews' }
  ];

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-brand-cream/90 backdrop-blur-md border-b border-brand-accent/10 shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <div 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="cursor-pointer group flex flex-col justify-center"
        >
          <span className="font-serif text-2xl font-bold tracking-tight text-neutral-900 leading-none">
            Kavya<span className="text-brand-accent">.</span>
          </span>
          <span className="sans-body text-[10px] tracking-[0.2em] uppercase text-neutral-500 font-medium mt-1">
            Sketch Artist
          </span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className={`font-sans text-sm tracking-wider font-medium relative py-2 transition-colors cursor-pointer ${
                activeSection === item.id
                  ? 'text-brand-charcoal'
                  : 'text-neutral-500 hover:text-brand-charcoal'
              }`}
            >
              {item.label}
              {activeSection === item.id && (
                <motion.div
                  layoutId="activeNavIndicator"
                  className="absolute bottom-0 left-0 right-0 h-[2px] bg-brand-accent"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          ))}
        </nav>

        {/* Social Icons & Contact Action */}
        <div className="hidden md:flex items-center space-x-6">
          <div className="flex items-center space-x-4 text-neutral-500">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-brand-accent transition-colors"
              aria-label="Instagram"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-brand-accent transition-colors"
              aria-label="YouTube"
            >
              <Youtube className="w-4 h-4" />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-brand-accent transition-colors"
              aria-label="Twitter"
            >
              <Twitter className="w-4 h-4" />
            </a>
            <a
              href="mailto:contact@kavyasharma.art"
              className="hover:text-brand-accent transition-colors"
              aria-label="Email"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>

          <button
            onClick={onContactClick}
            className="sans-body text-xs tracking-widest uppercase font-semibold border border-brand-charcoal px-5 py-2.5 rounded-full hover:bg-brand-charcoal hover:text-white transition-all duration-300 cursor-pointer"
          >
            Get in Touch
          </button>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-neutral-900 border border-neutral-300 p-2 rounded-full hover:bg-neutral-100 transition-colors"
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="absolute top-20 left-0 w-full bg-brand-cream border-b border-brand-accent/25 shadow-xl md:hidden z-40"
          >
            <div className="px-6 py-8 flex flex-col space-y-6">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`text-left font-serif text-lg py-1 border-b border-neutral-100 ${
                    activeSection === item.id ? 'text-brand-accent font-semibold' : 'text-neutral-700'
                  }`}
                >
                  {item.label}
                </button>
              ))}

              <div className="flex items-center space-x-6 pt-4 border-t border-neutral-100">
                <a href="https://instagram.com" className="text-neutral-500 hover:text-brand-accent">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="https://youtube.com" className="text-neutral-500 hover:text-brand-accent">
                  <Youtube className="w-5 h-5" />
                </a>
                <a href="https://twitter.com" className="text-neutral-500 hover:text-brand-accent">
                  <Twitter className="w-5 h-5" />
                </a>
                <a href="mailto:contact@kavyasharma.art" className="text-neutral-500 hover:text-brand-accent">
                  <Mail className="w-5 h-5" />
                </a>
              </div>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onContactClick();
                }}
                className="w-full text-center sans-body text-xs tracking-widest uppercase font-semibold bg-brand-charcoal text-white py-3.5 rounded-full hover:bg-neutral-800 transition-colors"
              >
                Get in Touch
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
