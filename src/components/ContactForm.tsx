import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, MapPin, Send, X, CheckSquare, UploadCloud, FileImage } from 'lucide-react';

interface ContactFormProps {
  isOpen: boolean;
  onClose: () => void;
  presetSubject?: string;
  presetPrice?: number;
}

// CTA component at the bottom of the page
export function ContactCTA({ onContactClick }: { onContactClick: () => void }) {
  const ctaBg = "/src/assets/images/hand_sketching_hero_1780275706684.png";

  return (
    <section id="contact-cta" className="relative py-28 bg-neutral-950 text-white overflow-hidden text-center flex flex-col justify-center items-center">
      {/* Background sketch layer opacity */}
      <div className="absolute inset-0 z-0 opacity-15">
        <img
          src={ctaBg}
          alt="Hands sketching graphite details"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover grayscale"
        />
        <div className="absolute inset-0 bg-neutral-950/80" />
      </div>

      <div className="max-w-4xl mx-auto px-6 relative z-10 space-y-8">
        <span className="mono-details text-xs tracking-[0.3em] text-brand-accent uppercase font-bold block">
          Let's Create Together
        </span>
        
        <h2 className="font-serif text-4xl sm:text-6xl font-light text-white tracking-tight leading-tight">
          Have a Vision? <br /> Let's <span className="italic">Sketch</span> It.
        </h2>

        <p className="sans-body text-neutral-400 font-light text-sm sm:text-lg leading-relaxed max-w-2xl mx-auto">
          Whether it’s a cherished memory, a beloved pet, or a dreamscape from your imagination — every artwork begins with a simple conversation.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <button
            onClick={onContactClick}
            className="sans-body w-full sm:w-auto bg-brand-accent hover:bg-brand-accent-hover text-neutral-950 px-8 py-4 rounded-sm font-bold uppercase text-xs tracking-widest transition-colors duration-300 cursor-pointer"
          >
            Get in Touch
          </button>
          
          <button
            onClick={() => {
              const el = document.getElementById('commissions');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="sans-body w-full sm:w-auto border border-white/20 hover:border-white px-8 py-4 rounded-sm font-bold uppercase text-xs tracking-widest text-white transition-colors duration-300 cursor-pointer"
          >
            View Pricing
          </button>
        </div>
      </div>
    </section>
  );
}

// Full interactive feedback overlay sheet / drawer modal
export default function ContactForm({ isOpen, onClose, presetSubject, presetPrice }: ContactFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    commissionType: 'portrait',
    description: '',
    urgency: 'flexible'
  });

  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Mock network request action
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setTimeout(() => {
        setSubmitSuccess(false);
        setPreviewImage(null);
        setFormData({
          name: '',
          email: '',
          phone: '',
          commissionType: 'portrait',
          description: '',
          urgency: 'flexible'
        });
        onClose();
      }, 2500);
    }, 1500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          {/* Backdrop blur effect */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-neutral-950/65 backdrop-blur-xs"
          />

          {/* Drawer container body centered or aligned to right */}
          <div className="absolute inset-y-0 right-0 max-w-lg w-full bg-brand-cream shadow-2xl flex flex-col justify-between border-l border-brand-accent/20">
            {/* Header row */}
            <div className="p-6 border-b border-brand-accent/15 bg-white flex items-center justify-between">
              <div>
                <h3 className="font-serif text-2xl font-light text-brand-charcoal">
                  Start Your Project
                </h3>
                <p className="sans-body text-xs text-neutral-400">
                  {presetSubject ? `Query: ${presetSubject} (Est. ${presetPrice ? `₹${presetPrice.toLocaleString()}` : ''})` : 'Describe your custom drawing vision.'}
                </p>
              </div>

              <button
                onClick={onClose}
                className="p-2 hover:bg-neutral-100 rounded-full text-brand-charcoal duration-300 cursor-pointer"
                aria-label="Close Contact Panel"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable contact inputs */}
            <div className="flex-1 overflow-y-auto p-6 space-y-8 bg-[#FAF8F5]">
              <AnimatePresence mode="wait">
                {submitSuccess ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="h-full flex flex-col items-center justify-center text-center space-y-4 px-4 py-12"
                  >
                    <div className="p-4 bg-emerald-500/10 text-emerald-500 rounded-full animate-bounce">
                      <CheckSquare className="w-12 h-12" />
                    </div>
                    <h4 className="font-serif text-2xl font-light text-brand-charcoal">Brief Submitted!</h4>
                    <p className="sans-body text-sm text-neutral-500">
                      Your sketch brief has been transmitted to Kavya's drawing studio safely. Expect a detailed custom quotation, paper size sizing blueprint and timeline estimate via email within 24 hours.
                    </p>
                  </motion.div>
                ) : (
                  <form key="brief-form" onSubmit={handleSubmit} className="space-y-5">
                    
                    {/* Basic details */}
                    <div className="space-y-1.5">
                      <label htmlFor="modal-name" className="sans-body text-[10px] uppercase font-bold tracking-wider text-neutral-500">Your Full Name</label>
                      <input
                        id="modal-name"
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Vikramaditya Rao"
                        className="w-full bg-white border border-brand-accent/15 p-3 rounded text-sm focus:outline-none focus:border-brand-accent font-sans"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label htmlFor="modal-email" className="sans-body text-[10px] uppercase font-bold tracking-wider text-neutral-500">Email Address</label>
                        <input
                          id="modal-email"
                          type="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="vikram@studio.com"
                          className="w-full bg-white border border-brand-accent/15 p-3 rounded text-sm focus:outline-none focus:border-brand-accent font-sans"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label htmlFor="modal-phone" className="sans-body text-[10px] uppercase font-bold tracking-wider text-neutral-500">Phone Mobile</label>
                        <input
                          id="modal-phone"
                          type="tel"
                          name="phone"
                          required
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="+91 98765 43210"
                          className="w-full bg-white border border-brand-accent/15 p-3 rounded text-sm focus:outline-none focus:border-brand-accent font-sans"
                        />
                      </div>
                    </div>

                    {/* Commission style choice */}
                    {!presetSubject && (
                      <div className="space-y-1.5">
                        <label htmlFor="modal-type" className="sans-body text-[10px] uppercase font-bold tracking-wider text-neutral-500">Commission Classification Type</label>
                        <select
                          id="modal-type"
                          name="commissionType"
                          value={formData.commissionType}
                          onChange={handleChange}
                          className="w-full bg-white border border-brand-accent/15 p-3 rounded text-sm focus:outline-none focus:border-brand-accent font-sans font-medium text-neutral-700"
                        >
                          <option value="portrait">Traditional Portrait (Human/Faces)</option>
                          <option value="pet">Pet Sketch (Dogs/Cats/Horses)</option>
                          <option value="landscape">Landscape scenery (Study of nature/rivers)</option>
                          <option value="architecture">Architectural landmark perspective</option>
                          <option value="wildlife">Wildlife Graphite Masterpiece</option>
                        </select>
                      </div>
                    )}

                    {/* Image drag upload reference segment */}
                    <div className="space-y-2">
                      <label className="sans-body text-[10px] uppercase font-bold tracking-wider text-neutral-500 block">
                        Upload Reference Photograph (Optional)
                      </label>
                      <div
                        onClick={() => fileInputRef.current?.click()}
                        className="bg-white border-2 border-dashed border-brand-accent/20 hover:border-brand-accent p-6 rounded text-center cursor-pointer transition-colors space-y-2 flex flex-col items-center justify-center duration-300"
                      >
                        <input
                          type="file"
                          ref={fileInputRef}
                          onChange={handleImageChange}
                          accept="image/*"
                          className="hidden"
                        />
                        {previewImage ? (
                          <div className="flex items-center space-x-3 text-brand-accent font-medium text-xs">
                            <FileImage className="w-5 h-5" />
                            <span>Image attached successfully! Click to swap</span>
                          </div>
                        ) : (
                          <>
                            <UploadCloud className="w-8 h-8 text-neutral-400" />
                            <div>
                              <p className="sans-body text-xs font-semibold text-neutral-700">Drag or click to choose portrait photo</p>
                              <p className="sans-body text-[10px] text-neutral-400 mt-1">Accepts high resolution JPG, PNG up to 10MB</p>
                            </div>
                          </>
                        )}
                      </div>

                      {previewImage && (
                        <div className="relative aspect-video max-h-36 overflow-hidden rounded border border-brand-accent/10 bg-black mt-2">
                          <img
                            src={previewImage}
                            alt="Reference preview"
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-contain"
                          />
                        </div>
                      )}
                    </div>

                    {/* Text Area Description Brief */}
                    <div className="space-y-1.5">
                      <label htmlFor="modal-description" className="sans-body text-[10px] uppercase font-bold tracking-wider text-neutral-500">Sketch instructions / Creative Brief</label>
                      <textarea
                        id="modal-description"
                        name="description"
                        rows={4}
                        required
                        value={formData.description}
                        onChange={handleChange}
                        placeholder="Describe the desired background details, expression tone, special instructions..."
                        className="w-full bg-white border border-brand-accent/15 p-3 rounded text-sm focus:outline-none focus:border-brand-accent font-sans"
                      />
                    </div>

                    {/* Urgency */}
                    <div className="space-y-1.5">
                      <label className="sans-body text-[10px] uppercase font-bold tracking-wider text-neutral-500 block">Requested Completion Deadline</label>
                      <div className="grid grid-cols-3 gap-2">
                        {(['flexible', '1 month', 'rush (urgent)'] as const).map((urg) => (
                          <button
                            key={urg}
                            type="button"
                            onClick={() => setFormData({ ...formData, urgency: urg })}
                            className={`py-2 text-[10px] uppercase tracking-wider font-semibold rounded block text-center transition-colors border cursor-pointer capitalize ${
                              formData.urgency === urg
                                ? 'bg-brand-charcoal text-white border-brand-charcoal'
                                : 'bg-white text-neutral-500 hover:text-neutral-900 border-neutral-200'
                            }`}
                          >
                            {urg}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Submit Row */}
                    <div className="pt-4 border-t border-brand-accent/15">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full sans-body bg-brand-charcoal hover:bg-neutral-800 disabled:bg-neutral-400 text-white font-bold uppercase text-xs tracking-widest py-4 rounded-sm flex items-center justify-center space-x-2 transition-all cursor-pointer shadow-md duration-300"
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span>{isSubmitting ? "Transmitting Brief..." : "Send Request Brief"}</span>
                      </button>
                    </div>

                  </form>
                )}
              </AnimatePresence>
            </div>

            {/* Quick studios references in sticky footer */}
            <div className="p-6 border-t border-brand-accent/15 bg-white space-y-3.5 tracking-wide">
              <div className="flex items-center space-x-3 text-xs text-neutral-500">
                <Mail className="w-4 h-4 text-brand-accent" />
                <span>contact@kavyasharma.art</span>
              </div>
              <div className="flex items-center space-x-3 text-xs text-neutral-500">
                <Phone className="w-4 h-4 text-brand-accent" />
                <span>+91 97721 02911 (Studio hours Only)</span>
              </div>
              <div className="flex items-center space-x-3 text-xs text-neutral-500">
                <MapPin className="w-4 h-4 text-brand-accent" />
                <span>Jaipur, Rajasthan, India</span>
              </div>
            </div>

          </div>
        </div>
      )}
    </AnimatePresence>
  );
}
