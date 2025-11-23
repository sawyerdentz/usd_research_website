import { ResearchOpportunity } from '../types/opportunity';

export function searchOpportunities(
  opportunities: ResearchOpportunity[],
  query: string
): ResearchOpportunity[] {
  if (!query.trim()) {
    return opportunities;
  }

  const lowerQuery = query.toLowerCase();
  return opportunities.filter(opportunity =>
    opportunity.description?.toLowerCase().includes(lowerQuery) ||
    opportunity.title?.toLowerCase().includes(lowerQuery)
  );
}

export function filterByCategories(
  opportunities: ResearchOpportunity[],
  categories: string[]
): ResearchOpportunity[] {
  if (categories.length === 0) {
    return opportunities;
  }

  return opportunities.filter(opportunity =>
    categories.includes(opportunity.category)
  );
}

export function highlightText(text: string, query: string): string {
  if (!query.trim()) {
    return text;
  }

  const regex = new RegExp(`(${query})`, 'gi');
  return text.replace(regex, '<mark class="bg-yellow-200">$1</mark>');
}

