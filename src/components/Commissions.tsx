import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, Flame, HelpCircle, Sparkles, Sliders, FileText, Image } from 'lucide-react';
import { CommissionTier } from '../types';

interface CommissionsProps {
  onStartCommission: (tierName: string, calculatedPrice?: number) => void;
}

export default function Commissions({ onStartCommission }: CommissionsProps) {
  // Custom calculator state
  const [subjects, setSubjects] = useState<number>(1);
  const [medium, setMedium] = useState<'graphite' | 'charcoal' | 'mixed'>('charcoal');
  const [size, setSize] = useState<'A4' | 'A3' | 'A2' | 'A1'>('A3');
  const [framing, setFraming] = useState<'none' | 'basic' | 'premium'>('basic');
  const [extraFast, setExtraFast] = useState<boolean>(false);

  // Simple pricing algorithm
  const calculatePrice = () => {
    let base = 3500;
    
    // Subject multiplier
    if (subjects === 2) base += 2500;
    if (subjects > 2) base += 2500 + (subjects - 2) * 1800;

    // Medium cost addition
    if (medium === 'charcoal') base += 1000;
    if (medium === 'mixed') base += 2500;

    // Size additions
    if (size === 'A3') base += 2000;
    if (size === 'A2') base += 4500;
    if (size === 'A1') base += 8000;

    // Framing additions
    if (framing === 'basic') base += 1500;
    if (framing === 'premium') base += 3500;

    // Extra fast delivery
    if (extraFast) base += 2000;

    return base;
  };

  const currentPrice = calculatePrice();

  const standardTiers: CommissionTier[] = [
    {
      id: 'tier-1',
      name: 'Portrait Sketch',
      priceSymbol: '₹',
      price: 5000,
      features: [
        'Single subject',
        'A4 or A3 size',
        'Graphite pencil texturizing',
        '2-3 weeks delivery time',
        'Free framing consultation'
      ]
    },
    {
      id: 'tier-2',
      name: 'Premium Portrait',
      priceSymbol: '₹',
      price: 12000,
      isPopular: true,
      features: [
        'Up to 2 subjects fully detailed',
        'Custom paper sizing available',
        'Graphite & heavy dense charcoal',
        '3-4 weeks delivery time',
        'Premium high-end framing included'
      ]
    },
    {
      id: 'tier-3',
      name: 'Grand Commission',
      priceSymbol: '₹',
      price: 25000,
      features: [
        'Multiple subjects or background scene',
        'Large formats up to A1 size',
        'Mixed media of pen, ink & charcoal',
        '4-6 weeks custom priority queue',
        'Gallery-grade wooden presentation'
      ]
    }
  ];

  return (
    <section id="commissions" className="py-24 bg-brand-cream border-t border-brand-accent/10 relative">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="p-1 px-3 bg-brand-accent/10 rounded-full sans-body text-[10px] font-semibold tracking-[0.25em] uppercase text-brand-accent">
            Services
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl font-light text-brand-charcoal tracking-tight leading-tight">
            Commission Your Artwork
          </h2>
          <p className="sans-body text-neutral-600 font-light text-sm sm:text-base leading-relaxed">
            From intimate portraits to grand landscapes, bring your vision to life through the timeless medium of pencil and charcoal sketching.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch mb-24">
          {standardTiers.map((tier) => (
            <div
              key={tier.id}
              className={`relative bg-white border rounded rounded-md p-8 flex flex-col justify-between transition-all duration-500 hover:-translate-y-1 ${
                tier.isPopular
                  ? 'border-brand-accent bg-[#fbfbf9] shadow-xl md:scale-105 z-10'
                  : 'border-brand-accent/15'
              }`}
            >
              {tier.isPopular && (
                <div className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-1/2 bg-brand-accent text-white px-4 py-1 rounded text-[10px] uppercase tracking-widest font-bold flex items-center space-x-1.5 shadow">
                  <Flame className="w-3.5 h-3.5 fill-current" />
                  <span>Most Popular</span>
                </div>
              )}

              <div>
                <h3 className="font-serif text-2xl font-light text-brand-charcoal mb-3">
                  {tier.name}
                </h3>
                
                <div className="flex items-baseline mb-6 border-b border-brand-accent/10 pb-6">
                  <span className="font-serif text-base text-neutral-500 mr-1">From</span>
                  <span className="font-serif text-4xl font-semibold text-brand-charcoal">
                    {tier.priceSymbol}{tier.price.toLocaleString()}
                  </span>
                </div>

                <ul className="space-y-4 mb-8">
                  {tier.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start space-x-3 text-sm text-neutral-600 sans-body">
                      <Check className="w-4 h-4 text-brand-accent mt-0.5 flex-shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() => onStartCommission(tier.name, tier.price)}
                className={`sans-body text-center w-full py-3 rounded-full font-bold uppercase text-xs tracking-wider transition-colors duration-300 cursor-pointer ${
                  tier.isPopular
                    ? 'bg-brand-accent text-white hover:bg-brand-accent-hover'
                    : 'bg-brand-cream border border-neutral-300 hover:border-brand-charcoal text-brand-charcoal hover:bg-neutral-100'
                }`}
              >
                Start Commission
              </button>
            </div>
          ))}
        </div>

        {/* CUSTOM INTERACTIVE CALCULATOR BLOCK */}
        <div className="bg-brand-card rounded-xl border border-brand-accent/20 p-8 md:p-12 shadow-md">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Calculator Controls (Left 7 Columns) */}
            <div className="lg:col-span-7 space-y-8">
              <div className="space-y-2">
                <div className="flex items-center space-x-3 text-brand-accent">
                  <Sliders className="w-5 h-5" />
                  <span className="sans-body text-xs tracking-[0.25em] uppercase font-bold">Interactive Calculator</span>
                </div>
                <h3 className="font-serif text-3xl font-light text-brand-charcoal leading-tight">
                  Estimate Your Custom Artwork
                </h3>
                <p className="sans-body text-sm text-neutral-500 font-light">
                  Adjust custom specifications below to calculate real-time quote estimations for bespoke sketch briefs.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                
                {/* Number of Subjects */}
                <div className="space-y-2.5">
                  <label className="sans-body text-xs font-semibold tracking-wider text-neutral-700 uppercase block">
                    Number of Subjects ({subjects})
                  </label>
                  <div className="flex items-center justify-between border border-brand-accent/20 rounded bg-white p-1">
                    <button
                      onClick={() => setSubjects(Math.max(1, subjects - 1))}
                      className="p-2 px-4 font-mono font-bold text-lg hover:bg-neutral-100 rounded text-brand-charcoal"
                    >
                      -
                    </button>
                    <span className="sans-body font-bold text-brand-charcoal">{subjects}</span>
                    <button
                      onClick={() => setSubjects_internal(subjects + 1)}
                      className="p-2 px-4 font-mono font-bold text-lg hover:bg-neutral-100 rounded text-brand-charcoal"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Sizing Toggles */}
                <div className="space-y-2.5">
                  <label className="sans-body text-xs font-semibold tracking-wider text-neutral-700 uppercase block">
                    Paper Sizing
                  </label>
                  <div className="grid grid-cols-4 gap-1 border border-brand-accent/20 rounded bg-white p-1">
                    {(['A4', 'A3', 'A2', 'A1'] as const).map((sz) => (
                      <button
                        key={sz}
                        onClick={() => setSize(sz)}
                        className={`py-2 text-xs font-semibold rounded transition-colors ${
                          size === sz
                            ? 'bg-brand-charcoal text-white'
                            : 'bg-transparent text-neutral-500 hover:text-neutral-900'
                        }`}
                      >
                        {sz}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Medium choice */}
                <div className="space-y-2.5">
                  <label className="sans-body text-xs font-semibold tracking-wider text-neutral-700 uppercase block">
                    Drawing Medium
                  </label>
                  <select
                    value={medium}
                    onChange={(e: any) => setMedium(e.target.value)}
                    className="w-full bg-white border border-brand-accent/20 rounded p-3 text-sm font-sans tracking-wide font-medium text-neutral-700 focus:outline-none focus:border-brand-accent"
                  >
                    <option value="graphite">Graphite Pencil (Fine Detail)</option>
                    <option value="charcoal">Charcoal Graphite Mix (High Contrast)</option>
                    <option value="mixed">Mixed Pen, Ink & Wash (Complex Texture)</option>
                  </select>
                </div>

                {/* Framing Toggles */}
                <div className="space-y-2.5">
                  <label className="sans-body text-xs font-semibold tracking-wider text-neutral-700 uppercase block">
                    Framing Preference
                  </label>
                  <select
                    value={framing}
                    onChange={(e: any) => setFraming(e.target.value)}
                    className="w-full bg-white border border-brand-accent/20 rounded p-3 text-sm font-sans tracking-wide font-medium text-neutral-700 focus:outline-none focus:border-brand-accent"
                  >
                    <option value="none">No Frame (Shipped Rolled safely)</option>
                    <option value="basic">Standard Wooden Frame</option>
                    <option value="premium">Teakwood Premium Frame (+ Acrylic Glass)</option>
                  </select>
                </div>

              </div>

              {/* Priority Option */}
              <div className="flex items-center space-x-3 bg-white/50 p-4 rounded border border-brand-accent/10">
                <input
                  type="checkbox"
                  id="priority-checkbox"
                  checked={extraFast}
                  onChange={(e) => setExtraFast(e.target.checked)}
                  className="rounded text-brand-accent focus:ring-brand-accent h-4 w-4"
                />
                <label htmlFor="priority-checkbox" className="sans-body text-sm text-neutral-700 font-medium cursor-pointer">
                  Request Express Queue (Ships in 8-10 days • +₹2,000)
                </label>
              </div>
            </div>

            {/* Quote Estimation Details Panel (Right 5 columns) */}
            <div className="lg:col-span-5 bg-white border border-brand-accent/20 p-8 rounded-lg shadow-sm flex flex-col justify-between aspect-square max-w-[400px] mx-auto w-full">
              <div className="space-y-4">
                <span className="p-0.5 px-2 bg-brand-accent/10 rounded-full text-brand-accent text-[9px] font-bold tracking-widest uppercase">
                  Estimated Pricing
                </span>
                <div className="space-y-1.5 border-b border-neutral-100 pb-4">
                  <p className="sans-body text-xs text-neutral-400 font-medium tracking-wide uppercase">Quote estimation</p>
                  <h4 className="font-serif text-4xl sm:text-5xl font-semibold text-brand-charcoal">
                    ₹{currentPrice.toLocaleString()}
                  </h4>
                </div>

                <div className="space-y-3.5 pt-2">
                  <div className="flex justify-between text-xs font-sans text-neutral-500">
                    <span>Subjects Count:</span>
                    <span className="font-medium text-neutral-800">{subjects}</span>
                  </div>
                  <div className="flex justify-between text-xs font-sans text-neutral-500">
                    <span>Paper size standard:</span>
                    <span className="font-medium text-neutral-800">{size} format</span>
                  </div>
                  <div className="flex justify-between text-xs font-sans text-neutral-500">
                    <span>Selected Medium:</span>
                    <span className="font-medium text-neutral-800 capitalize">{medium}</span>
                  </div>
                  <div className="flex justify-between text-xs font-sans text-neutral-500">
                    <span>Framing Class:</span>
                    <span className="font-medium text-neutral-800 capitalize">{framing} frame</span>
                  </div>
                  {extraFast && (
                    <div className="flex justify-between text-xs font-sans text-amber-600 font-medium">
                      <span>Express Delivery Queue:</span>
                      <span>Included</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-neutral-100 space-y-3">
                <button
                  onClick={() => onStartCommission(`Custom Sketch Form - Size ${size} (${medium})`, currentPrice)}
                  className="w-full sans-body bg-brand-charcoal hover:bg-neutral-800 text-white py-3.5 rounded-sm font-bold uppercase text-xs tracking-widest transition-all cursor-pointer text-center duration-300"
                >
                  Book Instant Quote
                </button>
                <p className="sans-body text-[10px] text-center text-neutral-400 font-light">
                  *A non-refundable 30% advance holds drawing queue slot securely.
                </p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );

  function setSubjects_internal(newVal: number) {
    if (newVal <= 8) {
      setSubjects(newVal);
    }
  }
}
