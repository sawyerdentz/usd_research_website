export interface ResearchOpportunity {
  id?: string;
  title: string;
  description: string;
  category: string;
  image?: string;
  [key: string]: any; // Allow for additional fields from Excel
}

export interface FilterState {
  searchQuery: string;
  selectedCategories: string[];
}

