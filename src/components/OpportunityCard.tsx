import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ResearchOpportunity } from '../types/opportunity';

interface OpportunityCardProps {
  opportunity: ResearchOpportunity;
  index: number;
}

export default function OpportunityCard({ opportunity, index }: OpportunityCardProps) {
  // Try to load image from public/images folder, fallback to placeholder
  const getImagePath = () => {
    if (opportunity.image) return opportunity.image;
    
    // Try different image formats from public folder (Vite serves public/ at root)
    const basePath = `/images/${opportunity.id}`;
    const extensions = ['.jpg', '.jpeg', '.png', '.webp'];
    
    // Return first potential path (browser will handle 404)
    return `${basePath}${extensions[0]}`;
  };

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    // Use placeholder service with USD colors
    const titleText = opportunity.title.substring(0, 30).replace(/\s+/g, '+');
    const placeholderUrl = `https://via.placeholder.com/400x250/0D4F8C/FFFFFF?text=${titleText}`;
    if (e.currentTarget.src !== placeholderUrl) {
      e.currentTarget.src = placeholderUrl;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -8, transition: { duration: 0.2 } }}
      className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300"
    >
      <div className="relative h-48 bg-gradient-to-br from-usd-blue-800 to-usd-blue-900 overflow-hidden">
        <img
          src={getImagePath()}
          alt={opportunity.title}
          onError={handleImageError}
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute top-4 right-4">
          <span className="bg-usd-torero-500 text-white px-3 py-1 rounded-full text-xs font-semibold shadow-lg">
            {opportunity.category}
          </span>
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-serif font-bold text-gray-900 mb-3 line-clamp-2">
          {opportunity.title}
        </h3>
        <p className="text-gray-600 text-sm line-clamp-3 mb-4">
          {opportunity.description || 'No description available.'}
        </p>
        <div className="flex items-center justify-between">
          <span className="text-xs text-gray-500 font-medium">
            {opportunity.department || opportunity.category}
          </span>
          <Link
            to={`/opportunity/${opportunity.id}`}
            className="text-usd-blue-800 hover:text-usd-blue-900 font-semibold text-sm transition-colors"
          >
            <motion.span
              whileHover={{ x: 5 }}
              className="inline-flex items-center gap-1"
            >
              Learn More
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </motion.span>
          </Link>
        </div>
      </div>
    </motion.div>
  );
}

