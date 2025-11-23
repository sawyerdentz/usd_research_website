import { motion } from 'framer-motion';

interface FilterBarProps {
  categories: string[];
  selectedCategories: string[];
  onCategoryToggle: (category: string) => void;
}

export default function FilterBar({
  categories,
  selectedCategories,
  onCategoryToggle,
}: FilterBarProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="bg-white shadow-md rounded-lg p-4 mb-8"
    >
      <div className="flex flex-wrap items-center gap-3">
        <span className="text-sm font-semibold text-gray-700 mr-2">Filter by Category:</span>
        {categories.map((category, index) => {
          const isSelected = selectedCategories.includes(category);
          return (
            <motion.button
              key={category}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => onCategoryToggle(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                isSelected
                  ? 'bg-usd-blue-800 text-white shadow-md'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
              aria-pressed={isSelected}
            >
              {category}
              {isSelected && (
                <span className="ml-2" aria-hidden="true">
                  ×
                </span>
              )}
            </motion.button>
          );
        })}
        {selectedCategories.length > 0 && (
          <button
            onClick={() => {
              selectedCategories.forEach(cat => onCategoryToggle(cat));
            }}
            className="ml-auto text-sm text-usd-blue-800 hover:text-usd-blue-900 font-medium"
          >
            Clear all
          </button>
        )}
      </div>
    </motion.div>
  );
}

