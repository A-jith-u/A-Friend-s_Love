import { motion } from 'framer-motion';
import { Heart, Star, Sparkles } from 'lucide-react';

interface PolaroidPhoto {
  id: number;
  src: string;
  caption: string;
  rotation: number;
}

// Photo paths - replace with your actual photos in public folder
const photoUrls = [
  '/photo1.jpg.jpeg',
  '/photo2.jpg.jpeg',
  '/photo3.jpg.jpeg',
  '/photo4.jpg.jpeg',
  '/photo5.jpg.jpeg',
  '/photo6.jpg.jpeg',
  '/photo7.jpg.jpeg',
  '/photo8.jpg.jpeg',
  '/photo9.jpg.jpeg',
  '/photo10.jpg.jpeg',
  '/photo11.jpg.jpeg',
  '/photo12.jpg.jpeg',
  '/photo13.jpg.jpeg',
  '/photo14.jpg.jpeg',
  '/photo15.jpg.jpeg',
  '/photo16.jpg.jpeg',
  '/photo17.jpg.jpeg',
  '/photo18.jpg.jpeg',
  '/photo19.jpg.jpeg',
  '/photo20.jpg.jpeg',
  '/photo21.jpg.jpeg',
  '/photo22.jpg.jpeg',
  '/photo23.jpg.jpeg',
  '/photo24.jpg.jpeg',
  '/photo25.jpg.jpeg',
  '/photo26.jpg.jpeg',
  '/photo27.jpg.jpeg',
  '/photo28.jpg.jpeg',
  '/photo29.jpg.jpeg',
  '/photo30.jpg.jpeg',
];

// Captions for each photo (30 total)
const captions = [
  "A moment I keep close",
  "Your smile, my favorite",
  "Soft light, softer hearts",
  "You make ordinary golden",
  "A little more us",
  "My calm in every frame",
  "The way you look here",
  "Where laughter lives",
  "Our kind of perfect",
  "Warmth in a snapshot",
  "The day felt like home",
  "Holding this moment",
  "Time stood still",
  "Just us, just right",
  "A gentle kind of joy",
  "You, in full bloom",
  "My favorite memory",
  "The magic we found",
  "Love in the little things",
  "Our quiet happiness",
  "Golden light, golden you",
  "This is my safe place",
  "A day worth keeping",
  "Where we belong",
  "The smile I wait for",
  "A soft and lovely day",
  "The best kind of ordinary",
  "My heart here, always",
  "A perfect little forever",
  "You make this beautiful",
];

const generatePhotos = (): PolaroidPhoto[] => {
  return photoUrls.map((src, i) => ({
    id: i + 1,
    src,
    caption: captions[i] ?? "Our moment together",
    rotation: (Math.random() - 0.5) * 8,
  }));
};

const photos = generatePhotos();

export function AutoScrollingPhotos() {
  // Duplicate photos for seamless infinite scroll
  const duplicatedPhotos = [...photos, ...photos];

  return (
    <div className="w-full py-8 overflow-hidden">
      {/* Section Header */}
      <motion.div
        className="text-center mb-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="flex items-center justify-center gap-3 mb-3">
          <Sparkles className="w-5 h-5 text-lavender" />
          <h2 className="font-script text-3xl md:text-4xl text-lavender-glow">
            Our Beautiful Moments
          </h2>
          <Sparkles className="w-5 h-5 text-lavender" />
        </div>
        <p className="font-body text-muted-foreground text-lg">
          Every memory with you is a treasure I hold dear
        </p>
      </motion.div>

      {/* First Row - Scrolls Left */}
      <div className="relative mb-6">
        <motion.div
          className="flex gap-6 w-max"
          animate={{
            x: [0, -50 * photos.length * 4.5],
          }}
          transition={{
            x: {
              duration: 90,
              repeat: Infinity,
              ease: "linear",
            },
          }}
        >
          {duplicatedPhotos.map((photo, index) => (
            <PolaroidCard key={`row1-${index}`} photo={photo} />
          ))}
        </motion.div>
      </div>

      {/* Second Row - Scrolls Right */}
      <div className="relative">
        <motion.div
          className="flex gap-6 w-max"
          initial={{ x: -50 * photos.length * 4.5 }}
          animate={{
            x: [-(50 * photos.length * 4.5), 0],
          }}
          transition={{
            x: {
              duration: 95,
              repeat: Infinity,
              ease: "linear",
            },
          }}
        >
          {[...duplicatedPhotos].reverse().map((photo, index) => (
            <PolaroidCard key={`row2-${index}`} photo={photo} />
          ))}
        </motion.div>
      </div>

      {/* Decorative Stars */}
      <div className="flex justify-center mt-8 gap-4">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.5, 1, 0.5],
            }}
            transition={{
              duration: 2,
              delay: i * 0.3,
              repeat: Infinity,
            }}
          >
            <Star className="w-4 h-4 text-moonlight fill-moonlight/50" />
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function PolaroidCard({ photo }: { photo: PolaroidPhoto }) {
  return (
    <motion.div
      className="flex-shrink-0 group"
      style={{ rotate: `${photo.rotation}deg` }}
      whileHover={{ 
        scale: 1.05, 
        rotate: 0,
        zIndex: 10,
      }}
      transition={{ duration: 0.3 }}
    >
      {/* Polaroid Frame */}
      <div className="relative bg-cream p-3 pb-14 rounded-sm shadow-lg hover:shadow-dreamy transition-shadow duration-300 w-44">
        {/* Photo */}
        <div className="relative overflow-hidden bg-lilac/20 rounded-[2px] aspect-[3/4]">
          <img
            src={photo.src}
            alt={photo.caption}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          
          {/* Hover Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-lavender/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>

        {/* Caption Area */}
        <div className="absolute bottom-2 left-0 right-0 px-2">
          <p className="font-script text-sm text-center text-violet truncate">
            {photo.caption}
          </p>
        </div>

        {/* Decorative Heart */}
        <motion.div
          className="absolute -top-2 -right-2 opacity-0 group-hover:opacity-100 transition-opacity"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 1, repeat: Infinity }}
        >
          <Heart className="w-5 h-5 text-lavender fill-lavender" />
        </motion.div>

        {/* Tape Effect */}
        <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-12 h-4 bg-moonlight/40 rotate-2 rounded-sm" />
      </div>
    </motion.div>
  );
}
