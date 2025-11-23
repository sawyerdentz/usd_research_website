import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import Hero from '../components/Hero';
import FilterBar from '../components/FilterBar';
import OpportunityGrid from '../components/OpportunityGrid';
import Footer from '../components/Footer';
import { ResearchOpportunity } from '../types/opportunity';
import { searchOpportunities, filterByCategories } from '../utils/search';
import opportunitiesData from '../data/opportunities.json';

interface OpportunitiesData {
  opportunities: ResearchOpportunity[];
  categories: string[];
  total: number;
}

export default function Home() {
  const data = opportunitiesData as OpportunitiesData;
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);

  // Filter opportunities based on search and categories
  const filteredOpportunities = useMemo(() => {
    let filtered = data.opportunities;

    // Apply search filter
    if (searchQuery.trim()) {
      filtered = searchOpportunities(filtered, searchQuery);
    }

    // Apply category filter
    if (selectedCategories.length > 0) {
      filtered = filterByCategories(filtered, selectedCategories);
    }

    return filtered;
  }, [data.opportunities, searchQuery, selectedCategories]);

  const handleCategoryToggle = (category: string) => {
    setSelectedCategories(prev =>
      prev.includes(category)
        ? prev.filter(c => c !== category)
        : [...prev, category]
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main>
        <Hero onSearch={setSearchQuery} searchQuery={searchQuery} />
        
        <section id="opportunities" className="container mx-auto px-4 py-12">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <div className="mb-8">
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-2">
                Research Opportunities
              </h2>
              <p className="text-gray-600">
                {filteredOpportunities.length} of {data.total} opportunities
                {selectedCategories.length > 0 && ` in ${selectedCategories.length} categor${selectedCategories.length === 1 ? 'y' : 'ies'}`}
              </p>
            </div>

            <FilterBar
              categories={data.categories}
              selectedCategories={selectedCategories}
              onCategoryToggle={handleCategoryToggle}
            />

            <OpportunityGrid opportunities={filteredOpportunities} />
          </motion.div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

