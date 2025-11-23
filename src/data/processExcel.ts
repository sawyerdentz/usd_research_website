import XLSX from 'xlsx';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';
import { ResearchOpportunity } from '../types/opportunity.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Read the Excel file
const workbook = XLSX.readFile('student_research_opportunities.xlsx');
const sheetName = workbook.SheetNames[0];
const worksheet = workbook.Sheets[sheetName];

// Convert to JSON
const rawData: any[] = XLSX.utils.sheet_to_json(worksheet);

// Normalize column names (handle various formats)
function normalizeColumnName(name: string): string {
  return name
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '_')
    .replace(/[^a-z0-9_]/g, '');
}

// Normalize category names - combine similar categories
function normalizeCategoryName(category: string): string {
  const normalized = category.trim();
  
  // Combine Physics & Biophysics and Physics and Biophysics into one
  if (normalized === 'Physics & Biophysics' || normalized === 'Physics and Biophysics') {
    return 'Physics & Biophysics';
  }
  
  return normalized;
}

// Map raw data to ResearchOpportunity format
const opportunities: ResearchOpportunity[] = rawData.map((row, index) => {
  const normalizedRow: any = {};
  
  // Normalize all column names
  Object.keys(row).forEach(key => {
    normalizedRow[normalizeColumnName(key)] = row[key];
  });

  // Try to find common column name variations
  const getField = (variations: string[]): string | undefined => {
    for (const variation of variations) {
      if (normalizedRow[variation]) {
        return String(normalizedRow[variation]);
      }
    }
    return undefined;
  };

  const title = getField(['title', 'name', 'opportunity_name', 'research_title']) || 
                `${getField(['first_name'])} ${getField(['last_name'])} - ${getField(['department'])}` || 
                `Opportunity ${index + 1}`;
  const description = getField(['description', 'desc', 'details', 'summary', 'briefly_describe_your_available_research_projects_1000_characters_or_less']) || '';
  let category = getField(['category', 'categories', 'type', 'field', 'department']) || 'Uncategorized';
  
  // Normalize category names - combine Physics & Biophysics variants
  category = normalizeCategoryName(category);

  // Generate ID from title
  const id = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

  return {
    id,
    title,
    description,
    category,
    ...normalizedRow, // Keep all original fields
  };
});

// Extract unique categories
const categories = Array.from(new Set(opportunities.map(opp => opp.category))).sort();

// Create output object
const output = {
  opportunities,
  categories,
  total: opportunities.length,
  lastUpdated: new Date().toISOString(),
};

// Write to JSON file (relative to project root)
const projectRoot = path.resolve(__dirname, '../..');
const outputPath = path.join(projectRoot, 'src', 'data', 'opportunities.json');
fs.writeFileSync(outputPath, JSON.stringify(output, null, 2));

console.log(`✅ Processed ${opportunities.length} opportunities`);
console.log(`📁 Categories found: ${categories.join(', ')}`);
console.log(`💾 Saved to ${outputPath}`);

