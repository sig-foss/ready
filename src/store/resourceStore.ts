import { create } from 'zustand';
import { Resource, ResourceFilters, SearchResult } from '@/types';

interface ResourceStore {
  resources: Resource[];
  filteredResources: Resource[];
  filters: ResourceFilters;
  searchQuery: string;
  searchResults: SearchResult | null;
  isLoading: boolean;
  
  setResources: (resources: Resource[]) => void;
  setFilters: (filters: Partial<ResourceFilters>) => void;
  clearFilters: () => void;
  setSearchQuery: (query: string) => void;
  setSearchResults: (results: SearchResult | null) => void;
  setLoading: (loading: boolean) => void;
  updateResource: (id: string, updates: Partial<Resource>) => void;
  getResourceById: (id: string) => Resource | undefined;
}

export const useResourceStore = create<ResourceStore>((set, get) => ({
  resources: [],
  filteredResources: [],
  filters: {},
  searchQuery: '',
  searchResults: null,
  isLoading: false,
  
  setResources: (resources: Resource[]) => {
    set({ resources });
    set({ filteredResources: resources });
  },
  
  setFilters: (newFilters: Partial<ResourceFilters>) => {
    const currentFilters = get().filters;
    const updatedFilters = { ...currentFilters, ...newFilters };
    set({ filters: updatedFilters });
    
    const resources = get().resources;
    const filtered = filterResources(resources, updatedFilters);
    set({ filteredResources: filtered });
  },
  
  clearFilters: () => {
    set({ filters: {} });
    const resources = get().resources;
    set({ filteredResources: resources });
  },
  
  setSearchQuery: (query: string) => {
    set({ searchQuery: query });
  },
  
  setSearchResults: (results: SearchResult | null) => {
    set({ searchResults: results });
  },
  
  setLoading: (loading: boolean) => {
    set({ isLoading: loading });
  },
  
  updateResource: (id: string, updates: Partial<Resource>) => {
    const resources = get().resources;
    const updatedResources = resources.map(resource =>
      resource.id === id ? { ...resource, ...updates } : resource
    );
    set({ resources: updatedResources });
    
    const filtered = filterResources(updatedResources, get().filters);
    set({ filteredResources: filtered });
  },
  
  getResourceById: (id: string) => {
    return get().resources.find(resource => resource.id === id);
  },
}));

function filterResources(resources: Resource[], filters: ResourceFilters): Resource[] {
  return resources.filter(resource => {
    if (filters.type && filters.type.length > 0) {
      if (!filters.type.includes(resource.type)) return false;
    }
    
    if (filters.category && filters.category.length > 0) {
      if (!filters.category.includes(resource.category)) return false;
    }
    
    if (filters.language && filters.language.length > 0) {
      if (!filters.language.includes(resource.language)) return false;
    }
    
    if (filters.tags && filters.tags.length > 0) {
      const hasTag = filters.tags.some(tag => resource.tags.includes(tag));
      if (!hasTag) return false;
    }
    
    if (filters.author && filters.author.length > 0) {
      if (!resource.author || !filters.author.includes(resource.author)) return false;
    }
    
    if (filters.organization && filters.organization.length > 0) {
      if (!resource.organization || !filters.organization.includes(resource.organization)) return false;
    }
    
    if (filters.downloaded !== undefined) {
      if (filters.downloaded !== resource.isDownloaded) return false;
    }
    
    if (filters.availableOffline !== undefined) {
      if (filters.availableOffline !== resource.isAvailableOffline) return false;
    }
    
    if (filters.dateRange) {
      const pubDate = new Date(resource.publicationDate);
      const startDate = new Date(filters.dateRange.start);
      const endDate = new Date(filters.dateRange.end);
      
      if (pubDate < startDate || pubDate > endDate) return false;
    }
    
    return true;
  });
}