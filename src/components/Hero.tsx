import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import SearchBar from './SearchBar';

interface HeroProps {
  onSearch: (query: string) => void;
  searchQuery: string;
}

export default function Hero({ onSearch, searchQuery }: HeroProps) {
  const [backgroundImage, setBackgroundImage] = useState<string | null>(null);
  const [imageError, setImageError] = useState(false);

  // Background images - try USD CDN URLs first, then local files
  // These are example URLs - replace with actual USD image URLs or add local images
  const backgroundImageOptions = [
    // USD research/campus images (replace with actual URLs from USD website)
    'https://www.sandiego.edu/academics/research/images/research-hero.jpg',
    'https://www.sandiego.edu/images/campus/campus-hero.jpg',
    // Local images (place in public/images/hero/)
    '/images/hero/usd-campus-1.jpg',
    '/images/hero/usd-research-1.jpg',
    '/images/hero/usd-campus-2.jpg',
  ];

  useEffect(() => {
    // Try to load the first available image
    const tryLoadImage = (url: string): Promise<void> => {
      return new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => {
          setBackgroundImage(url);
          resolve();
        };
        img.onerror = () => reject();
        img.src = url;
      });
    };

    // Try each image option until one loads
    const loadBackgroundImage = async () => {
      for (const imageUrl of backgroundImageOptions) {
        try {
          await tryLoadImage(imageUrl);
          return; // Success, stop trying
        } catch {
          continue; // Try next image
        }
      }
      // If all fail, use gradient only
      setImageError(true);
    };

    loadBackgroundImage();
  }, []);

  const hasBackgroundImage = backgroundImage && !imageError;

  return (
    <section 
      className="relative text-white py-20 md:py-32 overflow-hidden"
      style={hasBackgroundImage ? {
        backgroundImage: `linear-gradient(rgba(0, 51, 102, 0.85), rgba(13, 79, 140, 0.85)), url(${backgroundImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        backgroundAttachment: 'fixed',
      } : undefined}
    >
      {/* Fallback gradient overlay - always present for consistency */}
      <div 
        className={`absolute inset-0 transition-opacity duration-500 ${
          hasBackgroundImage ? 'opacity-90' : 'opacity-100'
        }`}
        style={{
          background: 'linear-gradient(135deg, #003366 0%, #0D4F8C 50%, #1A6BB3 100%)',
        }}
      />
      
      {/* Subtle pattern overlay for texture */}
      <div 
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V4h4V2h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-4xl mx-auto text-center"
        >
          <h1 className="text-4xl md:text-6xl font-serif font-bold mb-6 text-balance drop-shadow-lg">
            Discover Research Opportunities
          </h1>
          <p className="text-xl md:text-2xl mb-12 text-gray-200 drop-shadow-md">
            Connect with faculty and explore cutting-edge research projects across disciplines
          </p>
          <div className="max-w-2xl mx-auto">
            <SearchBar onSearch={onSearch} searchQuery={searchQuery} />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

