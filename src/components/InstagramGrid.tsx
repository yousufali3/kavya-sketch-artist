import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Instagram, Eye, Heart, X } from 'lucide-react';

export default function InstagramGrid() {
  const [lightboxImg, setLightboxImg] = useState<string | null>(null);

  // 6 beautiful images matching the types from reference logo
  const instagramImages = [
    {
      id: 'ig-1',
      src: '/src/assets/images/ethereal_gaze_1780275736906.png',
      caption: 'Refining the shadows of Ethereal Gaze in active session.',
      likes: '4.2k'
    },
    {
      id: 'ig-2',
      src: '/src/assets/images/metamorphosis_sketch_1780275773330.png',
      caption: 'The intersection of graphite lines and surreal nature.',
      likes: '2.8k'
    },
    {
      id: 'ig-3',
      src: '/src/assets/images/wolf_sketch_1780275794808.png',
      caption: 'Framing up the wild wolf model test on custom board.',
      likes: '5.1k'
    },
    {
      id: 'ig-4',
      src: '/src/assets/images/hand_sketching_hero_1780275706684.png',
      caption: 'Fresh charcoal smudges, fingers black, drawing deep details.',
      likes: '3.6k'
    },
    {
      id: 'ig-5',
      src: '/src/assets/images/couple_sketch_1780275825059.png',
      caption: 'A custom anniversary commission centering real warm emotions.',
      likes: '6.2k'
    },
    {
      id: 'ig-6',
      src: '/src/assets/images/architecture_sketch_1780275809960.png',
      caption: 'Perspective lines and gray wash layouts of heritage alleys.',
      likes: '1.9k'
    }
  ];

  return (
    <section className="py-24 bg-brand-cream border-t border-brand-accent/10">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header segment */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="p-0.5 px-3 bg-brand-accent/10 rounded-full text-brand-accent text-[10px] uppercase font-semibold tracking-[0.3em] font-sans">
            @KAVYA_SHARMA_ART
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl font-light text-brand-charcoal tracking-tight leading-tight">
            Follow the Journey
          </h2>
          <p className="sans-body text-neutral-600 font-light text-sm sm:text-base leading-relaxed">
            Behind-the-scenes glimpses, work-in-progress, and the latest custom charcoal creations.
          </p>
        </div>

        {/* 6-grid collection */}
        <div className="grid grid-cols-2 lg:grid-cols-6 gap-4">
          {instagramImages.map((img) => (
            <div
              key={img.id}
              onClick={() => setLightboxImg(img.src)}
              className="group aspect-square bg-white border border-neutral-100 shadow-sm relative overflow-hidden rounded-md cursor-[zoom-in]"
            >
              <img
                src={img.src}
                alt={img.caption}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover grayscale opacity-90 group-hover:scale-110 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-750"
              />

              {/* Instagram Hover state banner overlay */}
              <div className="absolute inset-0 bg-neutral-950/40 opacity-0 group-hover:opacity-100 duration-300 transition-all flex flex-col justify-between p-4">
                <div className="flex justify-end text-white">
                  <Instagram className="w-4 h-4 cursor-pointer" />
                </div>
                <div className="text-white space-y-1">
                  <p className="font-sans font-bold text-xs flex items-center space-x-1">
                    <Heart className="w-3 h-3 fill-current text-white mr-1" />
                    <span>{img.likes}</span>
                  </p>
                  <p className="sans-body text-[9px] text-neutral-300 truncate leading-tight">
                    {img.caption}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Instalink bottom */}
        <div className="text-center mt-12">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            className="sans-body group inline-flex items-center space-x-2 text-xs font-semibold tracking-[0.2em] uppercase text-brand-charcoal hover:text-brand-accent border-b border-brand-charcoal hover:border-brand-accent pb-1 cursor-pointer transition-colors duration-300"
          >
            <Instagram className="w-4 h-4 text-brand-accent" />
            <span>Follow on Instagram</span>
          </a>
        </div>

        {/* Simple lightbox integration */}
        <AnimatePresence>
          {lightboxImg && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setLightboxImg(null)}
              className="fixed inset-0 bg-neutral-950/90 z-50 flex items-center justify-center p-6 cursor-[zoom-out]"
            >
              <button
                onClick={() => setLightboxImg(null)}
                className="absolute top-6 right-6 text-white hover:text-brand-accent bg-neutral-900 border border-white/10 p-2 rounded-full cursor-pointer"
                aria-label="Close Preview"
              >
                <X className="w-5 h-5" />
              </button>
              <motion.div
                initial={{ scale: 0.95 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.95 }}
                onClick={(e) => e.stopPropagation()}
                className="relative max-w-2xl max-h-[85vh] overflow-hidden rounded bg-black flex items-center justify-center"
              >
                <img
                  src={lightboxImg}
                  alt="Work in Progress Sketch Details"
                  referrerPolicy="no-referrer"
                  className="max-h-[80vh] max-w-full object-contain"
                />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
