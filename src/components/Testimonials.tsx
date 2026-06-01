import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, MessageSquarePlus, MessageSquareX, CheckCircle } from 'lucide-react';
import { Testimonial } from '../types';

export default function Testimonials() {
  const [reviews, setReviews] = useState<Testimonial[]>([
    {
      id: 'r-1',
      rating: 5,
      text: '"Kavya captured the essence of my late grandmother perfectly. The portrait brought tears to our entire family. Her attention to detail and emotional depth is unmatched."',
      author: 'Ananya Sharma',
      relation: 'Portrait Commission'
    },
    {
      id: 'r-2',
      rating: 5,
      text: '"The couple portrait she created for our anniversary is breathtaking. Every line, every shadow speaks volumes. It’s now the absolute centerpiece of our living room."',
      author: 'Rajesh Mehta',
      relation: 'Couple Portrait'
    },
    {
      id: 'r-3',
      rating: 5,
      text: '"I’ve commissioned three pieces now and each one exceeds expectations. Her ability to translate photographs into soulful pencil art is truly a gift."',
      author: 'Priya Nair',
      relation: 'Multiple Commissions'
    }
  ]);

  const [formOpen, setFormOpen] = useState(false);
  const [newAuthor, setNewAuthor] = useState('');
  const [newRelation, setNewRelation] = useState('Portrait Commission');
  const [newReview, setNewReview] = useState('');
  const [newRating, setNewRating] = useState(5);
  const [formSubmitted, setFormSubmitted] = useState(false);

  // Load reviews from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem('kavya_collector_reviews');
      if (saved) {
        setReviews(JSON.parse(saved));
      }
    } catch (_) {}
  }, []);

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAuthor || !newReview) return;

    const added: Testimonial = {
      id: `r-user-${Date.now()}`,
      rating: newRating,
      text: `"${newReview}"`,
      author: newAuthor,
      relation: newRelation
    };

    const updatedReviews = [added, ...reviews];
    setReviews(updatedReviews);
    try {
      localStorage.setItem('kavya_collector_reviews', JSON.stringify(updatedReviews));
    } catch (_) {}

    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setFormOpen(false);
      setNewAuthor('');
      setNewReview('');
      setNewRating(5);
    }, 2000);
  };

  return (
    <section id="testimonials" className="py-24 bg-brand-cream border-t border-brand-accent/10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="p-1 px-3 bg-brand-accent/10 rounded-full sans-body text-[10px] font-semibold tracking-[0.25em] uppercase text-brand-accent">
            Testimonials
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl font-light text-brand-charcoal tracking-tight leading-tight">
            Words from Collectors
          </h2>
          <p className="sans-body text-neutral-600 font-light text-sm sm:text-base leading-relaxed">
            What clients say about their experience and the pencil & charcoal artworks they received.
          </p>
        </div>

        {/* Reviews Cards list */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch mb-16">
          <AnimatePresence mode="popLayout">
            {reviews.map((rev) => (
              <motion.div
                key={rev.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="bg-white border border-brand-accent/15 p-8 rounded rounded-md shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                <div className="space-y-4">
                  {/* Rating Stars SVG */}
                  <div className="flex items-center space-x-1 text-amber-500">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < rev.rating ? 'fill-current' : 'text-neutral-200'
                        }`}
                      />
                    ))}
                  </div>

                  <p className="font-serif italic text-brand-charcoal text-base leading-relaxed">
                    {rev.text}
                  </p>
                </div>

                <div className="border-t border-neutral-100 mt-6 pt-4">
                  <h4 className="sans-body text-sm font-semibold text-brand-charcoal">
                    {rev.author}
                  </h4>
                  <p className="sans-body text-xs text-neutral-400 font-medium mt-0.5">
                    {rev.relation}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Interactive Expand button to Write Feedback */}
        <div className="text-center">
          <button
            onClick={() => setFormOpen(!formOpen)}
            className="sans-body group inline-flex items-center space-x-2 text-xs font-semibold tracking-[0.2em] uppercase text-brand-charcoal hover:text-brand-accent border border-brand-charcoal/30 hover:border-brand-accent px-6 py-3 rounded-full cursor-pointer transition-all duration-300"
          >
            {formOpen ? (
              <>
                <MessageSquareX className="w-4 h-4 text-brand-accent" />
                <span>Close Review Editor</span>
              </>
            ) : (
              <>
                <MessageSquarePlus className="w-4 h-4 text-brand-accent" />
                <span>Write Collector Review</span>
              </>
            )}
          </button>
        </div>

        {/* Dynamic sliding review collector editor sheet form */}
        <AnimatePresence>
          {formOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.4 }}
              className="max-w-md mx-auto mt-12 bg-brand-card border border-brand-accent/25 rounded-lg p-8 shadow-inner overflow-hidden"
            >
              <AnimatePresence mode="wait">
                {formSubmitted ? (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center py-8 space-y-3"
                  >
                    <CheckCircle className="w-12 h-12 text-emerald-500 mx-auto" />
                    <h4 className="font-serif text-xl font-medium text-brand-charcoal">Review Published!</h4>
                    <p className="sans-body text-xs text-neutral-500">Thank you for sharing your experience. Your feedback keeps our charcoal glowing.</p>
                  </motion.div>
                ) : (
                  <motion.form key="feedback-form" onSubmit={handleReviewSubmit} className="space-y-6">
                    <h3 className="font-serif text-2xl font-light text-brand-charcoal text-center">Share Your Feedback</h3>
                    
                    {/* Stars slider */}
                    <div className="space-y-2 text-center">
                      <label className="sans-body text-xs font-semibold text-neutral-500 tracking-wider block uppercase">Your Rating</label>
                      <div className="flex justify-center space-x-2 text-amber-500">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <button
                            type="button"
                            key={i}
                            onClick={() => setNewRating(i + 1)}
                            className="hover:scale-110 active:scale-95 duration-200 cursor-pointer"
                          >
                            <Star className={`w-6 h-6 ${i < newRating ? 'fill-current' : 'text-neutral-300'}`} />
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Author Box */}
                    <div className="space-y-1">
                      <label htmlFor="comp-author" className="sans-body text-[10px] tracking-wider uppercase font-semibold text-neutral-500">Your Full Name</label>
                      <input
                        id="comp-author"
                        type="text"
                        required
                        value={newAuthor}
                        onChange={(e) => setNewAuthor(e.target.value)}
                        placeholder="e.g. Vikram Sarabhai"
                        className="w-full bg-white border border-brand-accent/20 p-3 rounded-sm text-sm font-sans focus:outline-none focus:border-brand-accent"
                      />
                    </div>

                    {/* Commission relation dropdown */}
                    <div className="space-y-1">
                      <label htmlFor="comp-relation" className="sans-body text-[10px] tracking-wider uppercase font-semibold text-neutral-500">Commission Classification</label>
                      <select
                        id="comp-relation"
                        value={newRelation}
                        onChange={(e) => setNewRelation(e.target.value)}
                        className="w-full bg-white border border-brand-accent/20 p-3 rounded-sm text-sm font-sans focus:outline-none focus:border-brand-accent"
                      >
                        <option value="Portrait Commission">Portrait Commission</option>
                        <option value="Family Sketch">Family Sketch Portfolio</option>
                        <option value="Pet Charcoal Sketch">Pet Charcoal Sketch</option>
                        <option value="Landscape Study">Landscape Fine Art Study</option>
                        <option value="Architectural Client">Architectural Commission</option>
                      </select>
                    </div>

                    {/* Review textual draft */}
                    <div className="space-y-1">
                      <label htmlFor="comp-review" className="sans-body text-[10px] tracking-wider uppercase font-semibold text-neutral-500">Your Collector Experience</label>
                      <textarea
                        id="comp-review"
                        required
                        rows={4}
                        value={newReview}
                        onChange={(e) => setNewReview(e.target.value)}
                        placeholder="Describe the rendering detail, accuracy, and emotional resonance..."
                        className="w-full bg-white border border-brand-accent/20 p-3 rounded-sm text-sm font-sans focus:outline-none focus:border-brand-accent"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full sans-body bg-brand-charcoal hover:bg-neutral-800 text-white py-3.5 rounded font-bold uppercase text-xs tracking-widest cursor-pointer duration-300 transition-colors"
                    >
                      Publish Feedback
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
