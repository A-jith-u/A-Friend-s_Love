import { Suspense, lazy, useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HeroSection } from '@/components/birthday/HeroSection';
import { AutoScrollingPhotos } from '@/components/birthday/AutoScrollingPhotos';
import { WishesSection } from '@/components/birthday/WishesSection';
import { GiftsSection } from '@/components/birthday/GiftsSection';
import { Footer } from '@/components/birthday/Footer';
import { BackgroundMusic } from '@/components/birthday/BackgroundMusic';
import { LoadingAnimation } from '@/components/birthday/LoadingAnimation';
import { PageNavigation } from '@/components/birthday/PageNavigation';
import { LoveLetterSection } from '@/components/birthday/LoveLetterSection';
import { ReasonsSection } from '@/components/birthday/ReasonsSection';

// Lazy load the 3D component for better performance
const FloatingHearts3D = lazy(() =>
  import('@/components/birthday/FloatingHearts3D').then(module => ({
    default: module.FloatingHearts3D
  }))
);

const pageVariants = {
  initial: { 
    opacity: 0, 
    y: 100,
    scale: 0.95,
  },
  animate: { 
    opacity: 1, 
    y: 0,
    scale: 1,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    }
  },
  exit: { 
    opacity: 0, 
    y: -100,
    scale: 0.95,
    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1],
    }
  }
};

const pageNames = [
  "Welcome",
  "Our Memories", 
  "Love Letter",
  "Why I Love You",
  "Birthday Wishes",
  "Gifts & Celebrate"
];

export default function BirthdayPage() {
  const [isLoading, setIsLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const name = "Darshana";
  const date = "February 12, 2026";

  const totalPages = 6;

  const navigateToPage = useCallback((page: number) => {
    if (page < 0 || page >= totalPages || isTransitioning) return;
    setIsTransitioning(true);
    setCurrentPage(page);
    setTimeout(() => setIsTransitioning(false), 800);
  }, [isTransitioning]);

  // Handle wheel/scroll navigation
  useEffect(() => {
    if (isLoading) return;

    let lastScrollTime = 0;
    const scrollCooldown = 1200;

    const handleWheel = (e: WheelEvent) => {
      const now = Date.now();
      if (now - lastScrollTime < scrollCooldown) return;
      
      if (e.deltaY > 50) {
        navigateToPage(currentPage + 1);
        lastScrollTime = now;
      } else if (e.deltaY < -50) {
        navigateToPage(currentPage - 1);
        lastScrollTime = now;
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: true });
    return () => window.removeEventListener('wheel', handleWheel);
  }, [currentPage, isLoading, navigateToPage]);

  // Handle keyboard navigation
  useEffect(() => {
    if (isLoading) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        navigateToPage(currentPage + 1);
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        navigateToPage(currentPage - 1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentPage, isLoading, navigateToPage]);

  if (isLoading) {
    return <LoadingAnimation onComplete={() => setIsLoading(false)} />;
  }

  const renderPage = () => {
    switch (currentPage) {
      case 0:
        return <HeroSection name={name} date={date} />;
      case 1:
        return (
          <section className="min-h-screen py-20 px-6 md:px-12 lg:px-20 flex flex-col justify-center">
            <AutoScrollingPhotos />
          </section>
        );
      case 2:
        return <LoveLetterSection />;
      case 3:
        return <ReasonsSection />;
      case 4:
        return <WishesSection />;
      case 5:
        return (
          <>
            <GiftsSection />
            <Footer name={name} />
          </>
        );
      default:
        return <HeroSection name={name} date={date} />;
    }
  };

  return (
    <div className="h-screen w-screen bg-background text-foreground overflow-hidden">
      {/* Background Music */}
      <BackgroundMusic />

      {/* 3D Background */}
      <Suspense fallback={null}>
        <FloatingHearts3D />
      </Suspense>

      {/* Page Navigation */}
      <PageNavigation 
        currentPage={currentPage}
        totalPages={totalPages}
        onNavigate={navigateToPage}
        pageNames={pageNames}
      />

      {/* Page indicator */}
      <motion.div
        className="fixed top-6 left-1/2 -translate-x-1/2 z-50 glass-lavender px-6 py-2 rounded-full"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <span className="font-script text-lg text-lavender">
          {pageNames[currentPage]}
        </span>
      </motion.div>

      {/* Main content with page transitions */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentPage}
          variants={pageVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          className="h-full w-full overflow-y-auto relative z-10"
        >
          {renderPage()}
        </motion.div>
      </AnimatePresence>

      {/* Transition overlay */}
      <AnimatePresence>
        {isTransitioning && (
          <motion.div
            className="fixed inset-0 z-40 pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="absolute inset-0 bg-gradient-to-b from-rose/10 via-transparent to-rose/10" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
