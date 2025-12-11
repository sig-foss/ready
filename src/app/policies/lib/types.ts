export interface Policy {
  id: string;
  title: string;
  category: 'research' | 'programming' | 'operational' | 'financial' | 'environmental';
  subcategory: string;
  publishDate: string;
  lastUpdated: string;
  synopsis: string;
  commentary: string;
  fullContent?: string;
  downloads: DownloadLink[];
  relatedPolicies: string[];
  tags: string[];
  language: 'en' | 'ar' | 'ti';
}

export interface DownloadLink {
  id: string;
  title: string;
  format: 'PDF' | 'DOC' | 'XLS';
  size: string;
  url: string;
}

export interface PolicyFilter {
  categories: string[];
  dateRange: {
    start?: string;
    end?: string;
  };
  languages: string[];
  searchQuery: string;
  sortBy: 'date' | 'title' | 'category';
  sortOrder: 'asc' | 'desc';
}

export interface PolicyCardProps {
  policy: Policy;
  onBookmark?: (policyId: string) => void;
  isBookmarked?: boolean;
}

export interface PolicyFilterProps {
  filters: PolicyFilter;
  onFiltersChange: (filters: PolicyFilter) => void;
  availableCategories: string[];
  availableLanguages: string[];
}

export interface PolicyDetailProps {
  policy: Policy;
  relatedPolicies: Policy[];
}