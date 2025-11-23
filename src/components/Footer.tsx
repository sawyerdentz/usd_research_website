import { motion } from 'framer-motion';

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="bg-usd-blue-900 text-white mt-20"
    >
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-serif font-bold mb-4">Research Opportunities</h3>
            <p className="text-gray-300 text-sm">
              Connecting students with faculty research projects across all disciplines.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>
                <a href="#opportunities" className="hover:text-usd-torero-500 transition-colors">
                  Browse Opportunities
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-usd-torero-500 transition-colors">
                  About
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <p className="text-sm text-gray-300">
              For questions about research opportunities, please contact your department.
            </p>
          </div>
        </div>
        <div className="border-t border-usd-blue-800 mt-8 pt-8 text-center text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} Research Opportunities Portal. All rights reserved.</p>
        </div>
      </div>
    </motion.footer>
  );
}

