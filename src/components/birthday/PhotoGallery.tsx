import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, X, ChevronLeft, ChevronRight, Heart } from 'lucide-react';
import { Dialog, DialogContent } from '@/components/ui/dialog';

interface Photo {
  id: number;
  src: string;
  caption: string;
  date: string;
}

// Placeholder photos - replace with your actual photos
const photos: Photo[] = [
  { id: 1, src: '/photo1.jpg.jpeg', caption: 'Our first adventure together', date: 'January 2024' },
  { id: 2, src: '/photo2.jpg.jpeg', caption: 'That magical sunset', date: 'February 2024' },
  { id: 3, src: '/photo3.jpg.jpeg', caption: 'Laughing until we cried', date: 'March 2024' },
  { id: 4, src: '/photo4.jpg.jpeg', caption: 'Your beautiful smile', date: 'April 2024' },
  { id: 5, src: '/photo5.jpg.jpeg', caption: 'Dancing in the rain', date: 'May 2024' },
  { id: 6, src: '/photo6.jpg.jpeg', caption: 'Coffee dates with you', date: 'June 2024' },
  { id: 7, src: '/photo7.jpg.jpeg', caption: 'Movie night cuddles', date: 'July 2024' },
  { id: 8, src: '/photo8.jpg.jpeg', caption: 'Our favorite spot', date: 'August 2024' },
  { id: 9, src: '/photo9.jpg.jpeg', caption: 'Making memories', date: 'September 2024' },
  { id: 10, src: '/photo10.jpg.jpeg', caption: 'Under the stars', date: 'October 2024' },
  { id: 11, src: '/photo11.jpg.jpeg', caption: 'Your gentle eyes', date: 'November 2024' },
  { id: 12, src: '/photo12.jpg.jpeg', caption: 'Sunrise together', date: 'December 2024' },
  { id: 13, src: '/photo13.jpg.jpeg', caption: 'Winter wonderland', date: 'January 2025' },
  { id: 14, src: '/photo14.jpg.jpeg', caption: 'Spring flowers', date: 'February 2025' },
  { id: 15, src: '/photo15.jpg.jpeg', caption: 'Beach day memories', date: 'March 2025' },
  { id: 16, src: '/photo16.jpg.jpeg', caption: 'Picnic in the park', date: 'April 2025' },
  { id: 17, src: '/photo17.jpg.jpeg', caption: 'Sunset ride', date: 'May 2025' },
  { id: 18, src: '/photo18.jpg.jpeg', caption: 'Dinner for two', date: 'June 2025' },
  { id: 19, src: '/photo19.jpg.jpeg', caption: 'Summer adventures', date: 'July 2025' },
  { id: 20, src: '/photo20.jpg.jpeg', caption: 'Festival fun', date: 'August 2025' },
  { id: 21, src: '/photo21.jpg.jpeg', caption: 'Fall colors', date: 'September 2025' },
  { id: 22, src: '/photo22.jpg.jpeg', caption: 'Cozy nights', date: 'October 2025' },
  { id: 23, src: '/photo23.jpg.jpeg', caption: 'Holiday magic', date: 'November 2025' },
  { id: 24, src: '/photo24.jpg.jpeg', caption: 'New Year celebration', date: 'December 2025' },
  { id: 25, src: '/photo25.jpg.jpeg', caption: 'Sweet moments', date: 'January 2026' },
  { id: 26, src: '/photo26.jpg.jpeg', caption: 'Laughter and joy', date: 'February 2026' },
  { id: 27, src: '/photo27.jpg.jpeg', caption: 'Forever with you', date: 'February 2026' },
  { id: 28, src: '/photo28.jpg.jpeg', caption: 'Your smile', date: 'February 2026' },
  { id: 29, src: '/photo29.jpg.jpeg', caption: 'Our love story', date: 'February 2026' },
  { id: 30, src: '/photo30.jpg.jpeg', caption: 'Always and forever', date: 'February 2026' },
];

export function PhotoGallery() {
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  const handlePrevious = () => {
    if (!selectedPhoto) return;
    const currentIndex = photos.findIndex(p => p.id === selectedPhoto.id);
    const previousIndex = currentIndex === 0 ? photos.length - 1 : currentIndex - 1;
    setSelectedPhoto(photos[previousIndex]);
  };

  const handleNext = () => {
    if (!selectedPhoto) return;
    const currentIndex = photos.findIndex(p => p.id === selectedPhoto.id);
    const nextIndex = currentIndex === photos.length - 1 ? 0 : currentIndex + 1;
    setSelectedPhoto(photos[nextIndex]);
  };

  return (
    <section className="min-h-screen py-20 px-6 md:px-12 lg:px-20 flex flex-col justify-center">
      <div className="w-full max-w-[1600px] mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <Camera className="w-8 h-8 text-rose" />
            <h2 className="font-display text-4xl md:text-5xl font-bold text-romantic-gradient">
              Our Memories
            </h2>
            <Camera className="w-8 h-8 text-rose" />
          </div>
          <p className="font-body text-xl text-muted-foreground max-w-2xl mx-auto">
            Every moment with you is a treasure I hold close to my heart
          </p>
        </motion.div>

        {/* Photo grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {photos.map((photo, index) => (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative group cursor-pointer"
              onMouseEnter={() => setHoveredId(photo.id)}
              onMouseLeave={() => setHoveredId(null)}
              onClick={() => setSelectedPhoto(photo)}
            >
              <div className="romantic-card overflow-hidden aspect-square transition-all duration-500 group-hover:glow-rose">
                <img
                  src={photo.src}
                  alt={photo.caption}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                
                {/* Overlay */}
                <AnimatePresence>
                  {hoveredId === photo.id && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/50 to-transparent flex flex-col justify-end p-6"
                    >
                      <p className="font-body text-lg text-foreground font-medium mb-1">
                        {photo.caption}
                      </p>
                      <p className="font-script text-gold text-sm">
                        {photo.date}
                      </p>
                      <Heart className="absolute top-4 right-4 w-6 h-6 text-rose fill-current" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Lightbox */}
        <Dialog open={!!selectedPhoto} onOpenChange={() => setSelectedPhoto(null)}>
          <DialogContent className="max-w-5xl bg-background/95 backdrop-blur-xl border-rose/20 p-0 overflow-hidden">
            {selectedPhoto && (
              <div className="relative">
                <button
                  onClick={() => setSelectedPhoto(null)}
                  className="absolute top-4 right-4 z-10 p-2 rounded-full bg-background/80 text-foreground hover:bg-rose hover:text-rose-foreground transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
                
                <button
                  onClick={handlePrevious}
                  className="absolute left-4 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full bg-background/80 text-foreground hover:bg-rose hover:text-rose-foreground transition-colors"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                
                <button
                  onClick={handleNext}
                  className="absolute right-4 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full bg-background/80 text-foreground hover:bg-rose hover:text-rose-foreground transition-colors"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>

                <img
                  src={selectedPhoto.src}
                  alt={selectedPhoto.caption}
                  className="w-full aspect-video object-cover"
                />
                
                <div className="p-6 text-center">
                  <p className="font-body text-xl text-foreground mb-2">
                    {selectedPhoto.caption}
                  </p>
                  <p className="font-script text-gold flex items-center justify-center gap-2">
                    <Heart className="w-4 h-4 fill-current text-rose" />
                    {selectedPhoto.date}
                    <Heart className="w-4 h-4 fill-current text-rose" />
                  </p>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
}
