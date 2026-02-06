import { motion } from 'framer-motion';

interface FloatingPhoto {
  id: number;
  src: string;
  position: 'left' | 'right';
  top: string;
  delay: number;
  duration: number;
  size: 'small' | 'medium' | 'large';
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

// Generate 38 polaroid photos positioned only on edges (left and right sides)
const generatePhotos = (): FloatingPhoto[] => {
  const photos: FloatingPhoto[] = [];
  for (let i = 0; i < 38; i++) {
    const isLeft = i % 2 === 0;
    const sizeRandom = i % 5;
    photos.push({
      id: i + 1,
      src: photoUrls[i % photoUrls.length],
      position: isLeft ? 'left' : 'right',
      top: `${3 + (i % 12) * 8}%`,
      delay: (i * 0.6) % 12,
      duration: 35 + Math.random() * 15,
      size: sizeRandom === 0 ? 'large' : sizeRandom < 3 ? 'medium' : 'small',
    });
  }
  return photos;
};

const floatingPhotos = generatePhotos();

export function FloatingPhotos() {
  return (
    <div className="fixed inset-0 pointer-events-none z-5 overflow-hidden">
      {floatingPhotos.map((photo) => {
        const sizeMap = {
          small: { w: 90, h: 115, padding: 6, bottomPad: 24 },
          medium: { w: 110, h: 140, padding: 7, bottomPad: 28 },
          large: { w: 130, h: 165, padding: 8, bottomPad: 32 },
        };
        const size = sizeMap[photo.size];
        const xOffset = photo.position === 'left' ? '1%' : '90%';

        return (
          <motion.div
            key={photo.id}
            className="absolute"
            style={{
              top: photo.top,
              left: xOffset,
            }}
            initial={{
              opacity: 0,
              y: 80,
              rotate: photo.position === 'left' ? -12 : 12,
            }}
            animate={{
              opacity: [0, 0.85, 0.85, 0],
              y: [80, -30, -120, -250],
              rotate: [
                photo.position === 'left' ? -12 : 12,
                photo.position === 'left' ? -5 : 5,
                photo.position === 'left' ? -8 : 8,
              ],
              x: photo.position === 'left' ? [0, 8, 4, 12] : [0, -8, -4, -12],
            }}
            transition={{
              duration: photo.duration,
              delay: photo.delay,
              repeat: Infinity,
              repeatDelay: 2 + Math.random() * 4,
              ease: 'easeInOut',
            }}
          >
            {/* Polaroid frame */}
            <motion.div
              className="relative bg-cream shadow-xl rounded-sm"
              style={{
                width: `${size.w}px`,
                padding: `${size.padding}px`,
                paddingBottom: `${size.bottomPad}px`,
              }}
              animate={{
                rotate: [-1.5, 1.5, -1.5],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              {/* Photo inside polaroid */}
              <div
                className="relative w-full bg-gray-100 overflow-hidden rounded-sm"
                style={{
                  aspectRatio: '4 / 5',
                }}
              >
                <img
                  src={photo.src}
                  alt={`Memory ${photo.id}`}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    // Fallback if image fails to load
                    (e.target as HTMLImageElement).src =
                      'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="100" height="125"%3E%3Crect fill="%23e5e7eb" width="100" height="125"/%3E%3Ctext x="50" y="62" text-anchor="middle" fill="%239ca3af" font-size="12"%3ENo image%3C/text%3E%3C/svg%3E';
                  }}
                />
              </div>

              {/* Polaroid bottom text area */}
              <div className="mt-2 text-center">
                <p className="text-xs text-gray-600 font-handwriting">
                  Memory #{photo.id}
                </p>
              </div>
            </motion.div>
          </motion.div>
        );
      })}
    </div>
  );
}
