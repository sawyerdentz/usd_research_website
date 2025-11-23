import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { ResearchOpportunity } from '../types/opportunity';
import opportunitiesData from '../data/opportunities.json';

interface OpportunitiesData {
  opportunities: ResearchOpportunity[];
  categories: string[];
  total: number;
}

export default function OpportunityDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const data = opportunitiesData as OpportunitiesData;

  const opportunity = data.opportunities.find(opp => opp.id === id);

  if (!opportunity) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-serif font-bold text-gray-900 mb-4">Opportunity Not Found</h1>
          <p className="text-gray-600 mb-8">The research opportunity you're looking for doesn't exist.</p>
          <Link
            to="/"
            className="inline-block bg-usd-blue-800 text-white px-6 py-3 rounded-lg hover:bg-usd-blue-900 transition-colors"
          >
            Back to Opportunities
          </Link>
        </div>
      </div>
    );
  }

  // Get image path
  const getImagePath = () => {
    if (opportunity.image) return opportunity.image;
    const basePath = `/images/${opportunity.id}`;
    return `${basePath}.jpg`;
  };

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const titleText = opportunity.title.substring(0, 30).replace(/\s+/g, '+');
    e.currentTarget.src = `https://via.placeholder.com/1200x600/0D4F8C/FFFFFF?text=${titleText}`;
  };

  // Format dates
  const researchPeriod = opportunity.period_that_you_are_seeking_a_students_for_research || 'Not specified';
  const qualifications = opportunity.are_there_any_required_or_desired_qualifications_the_student_should_have_major_courses_research_experience_etc || 'No specific qualifications listed.';

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      {/* Hero Image Section */}
      <div className="relative h-64 md:h-96 bg-gradient-to-br from-usd-blue-800 to-usd-blue-900 overflow-hidden">
        <img
          src={getImagePath()}
          alt={opportunity.title}
          onError={handleImageError}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-usd-blue-900 via-transparent to-transparent" />
        
        {/* Back Button */}
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => navigate(-1)}
          className="absolute top-4 left-4 bg-white/90 hover:bg-white text-usd-blue-900 px-4 py-2 rounded-lg font-semibold transition-all flex items-center gap-2 shadow-lg"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back
        </motion.button>

        {/* Category Badge */}
        <div className="absolute top-4 right-4">
          <span className="bg-usd-torero-500 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
            {opportunity.category}
          </span>
        </div>

        {/* Title Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-8">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-3xl md:text-5xl font-serif font-bold text-white drop-shadow-lg"
          >
            {opportunity.title}
          </motion.h1>
        </div>
      </div>

      {/* Content Section */}
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-lg shadow-lg p-8 md:p-12"
          >
            {/* Department */}
            <div className="mb-6">
              <span className="text-sm font-semibold text-usd-blue-800 uppercase tracking-wide">
                {opportunity.department || opportunity.category}
              </span>
            </div>

            {/* Description */}
            <div className="mb-8">
              <h2 className="text-2xl font-serif font-bold text-gray-900 mb-4">Research Description</h2>
              <div className="prose prose-lg max-w-none">
                <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                  {opportunity.description || 'No description available.'}
                </p>
              </div>
            </div>

            {/* Information Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              {/* Research Period */}
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2 flex items-center gap-2">
                  <svg className="w-5 h-5 text-usd-blue-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  Research Period
                </h3>
                <p className="text-gray-700">{researchPeriod}</p>
              </div>

              {/* Contact Information */}
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2 flex items-center gap-2">
                  <svg className="w-5 h-5 text-usd-blue-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  Contact Information
                </h3>
                <div className="space-y-2">
                  <p className="text-gray-700">
                    <strong>{opportunity.first_name} {opportunity.last_name}</strong>
                  </p>
                  <a
                    href={`mailto:${opportunity.email_address}`}
                    className="text-usd-blue-800 hover:text-usd-blue-900 hover:underline"
                  >
                    {opportunity.email_address}
                  </a>
                </div>
              </div>
            </div>

            {/* Qualifications */}
            <div className="mb-8">
              <h2 className="text-2xl font-serif font-bold text-gray-900 mb-4">Required Qualifications</h2>
              <div className="bg-blue-50 border-l-4 border-usd-blue-800 p-6 rounded-r-lg">
                <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                  {qualifications}
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-gray-200">
              <a
                href={`mailto:${opportunity.email_address}?subject=Research Opportunity Inquiry: ${opportunity.title}`}
                className="flex-1 bg-usd-blue-800 text-white px-6 py-3 rounded-lg font-semibold hover:bg-usd-blue-900 transition-colors text-center"
              >
                Contact Researcher
              </a>
              <Link
                to="/"
                className="flex-1 bg-gray-200 text-gray-800 px-6 py-3 rounded-lg font-semibold hover:bg-gray-300 transition-colors text-center"
              >
                Browse More Opportunities
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

