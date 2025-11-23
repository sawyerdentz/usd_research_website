import { motion } from 'framer-motion';
import { ResearchOpportunity } from '../types/opportunity';
import OpportunityCard from './OpportunityCard';

interface OpportunityGridProps {
  opportunities: ResearchOpportunity[];
}

export default function OpportunityGrid({ opportunities }: OpportunityGridProps) {
  if (opportunities.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-center py-20"
      >
        <div className="max-w-md mx-auto">
          <svg
            className="mx-auto h-24 w-24 text-gray-400 mb-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <h3 className="text-2xl font-serif font-bold text-gray-900 mb-2">
            No opportunities found
          </h3>
          <p className="text-gray-600">
            Try adjusting your search or filter criteria
          </p>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {opportunities.map((opportunity, index) => (
        <OpportunityCard
          key={opportunity.id || index}
          opportunity={opportunity}
          index={index}
        />
      ))}
    </div>
  );
}

