'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

interface Photo {
  url: string;
  caption: string;
}

interface PolaroidGalleryProps {
  photos: Photo[];
}

const ROTATIONS = [-3, 1.5, -1, 2.5, -2, 1];

/**
 * PolaroidGallery – displays photos in tilted polaroid frames.
 * Falls back to a beautiful placeholder illustration when no photo URL.
 */
export default function PolaroidGallery({ photos }: PolaroidGalleryProps) {
  return (
    <section className="py-16 px-4 reveal" id="gallery">
      <div className="max-w-lg mx-auto">
        {/* Section heading */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
        >
          <p className="font-sans text-xs tracking-widest uppercase mb-2" style={{ color: '#877276' }}>
            our memories
          </p>
          <h2 className="font-script text-4xl" style={{ color: '#9D3D5D' }}>
            The Scrapbook 📸
          </h2>
        </motion.div>

        {/* Polaroids grid */}
        <div className="flex flex-wrap justify-center gap-6">
          {photos.map((photo, i) => (
            <motion.div
              key={i}
              className="polaroid w-44 sm:w-48"
              style={{ transform: `rotate(${ROTATIONS[i % ROTATIONS.length]}deg)` }}
              initial={{ opacity: 0, y: 40, rotate: ROTATIONS[i % ROTATIONS.length] - 5 }}
              whileInView={{ opacity: 1, y: 0, rotate: ROTATIONS[i % ROTATIONS.length] }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: i * 0.15, duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
              whileHover={{ scale: 1.05, rotate: 0, zIndex: 10 }}
            >
              {/* Photo area */}
              <div
                className="w-full aspect-square overflow-hidden flex items-center justify-center"
                style={{ background: '#FFE8F1' }}
              >
                {photo.url ? (
                  <Image
                    src={photo.url}
                    alt={photo.caption}
                    width={160}
                    height={160}
                    className="object-cover w-full h-full"
                  />
                ) : (
                  // Beautiful placeholder
                  <div className="w-full h-full flex flex-col items-center justify-center gap-2">
                    <span className="text-4xl">📷</span>
                    <span className="text-xs font-sans" style={{ color: '#877276' }}>
                      Add photo
                    </span>
                  </div>
                )}
              </div>

              {/* Caption */}
              <p
                className="mt-2 text-center text-xs font-sans leading-tight"
                style={{ color: '#544246' }}
              >
                {photo.caption}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
