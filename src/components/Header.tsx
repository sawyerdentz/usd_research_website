import { motion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';

export default function Header() {
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="bg-white text-gray-900 shadow-md"
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-3 hover:opacity-80 transition-opacity">
            <h1 className="text-2xl font-serif font-bold text-usd-blue-900">Research Opportunities</h1>
          </Link>
          <div className="flex items-center space-x-6">
            <nav className="hidden md:flex items-center space-x-6">
              {isHomePage ? (
                <a href="#opportunities" className="text-gray-700 hover:text-usd-torero-500 transition-colors">
                  Browse
                </a>
              ) : (
                <Link to="/" className="text-gray-700 hover:text-usd-torero-500 transition-colors">
                  Browse All
                </Link>
              )}
            </nav>
            {/* USD Logo */}
            <div className="flex items-center">
              <img
                src="/usd-logo.svg"
                alt="University of San Diego"
                className="h-10 md:h-12 w-auto"
                onError={(e) => {
                  // Fallback to PNG if SVG doesn't exist
                  const target = e.currentTarget;
                  if (target.src.endsWith('.svg')) {
                    target.src = '/usd-logo.png';
                  } else if (target.src.endsWith('.png')) {
                    // If PNG also doesn't exist, hide the image
                    target.style.display = 'none';
                  }
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </motion.header>
  );
}

