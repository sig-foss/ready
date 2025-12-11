'use client';

import { useState, useEffect, useMemo } from 'react';
import { Policy, PolicyFilter } from '../lib/types';
import { mockPolicies } from '../lib/mockPolicies';

export function usePolicies() {
  const [policies, setPolicies] = useState<Policy[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Simulate API call
  useEffect(() => {
    const fetchPolicies = async () => {
      try {
        setLoading(true);
        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 500));
        setPolicies(mockPolicies);
        setError(null);
      } catch (err) {
        setError('Failed to fetch policies');
        console.error('Error fetching policies:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchPolicies();
  }, []);

  const getPolicyById = (id: string): Policy | undefined => {
    return policies.find(policy => policy.id === id);
  };

  const getRelatedPolicies = (policyId: string, limit: number = 3): Policy[] => {
    const policy = getPolicyById(policyId);
    if (!policy) return [];

    return policies
      .filter(p => 
        p.id !== policyId && 
        (policy.relatedPolicies.includes(p.id) || 
         p.category === policy.category ||
         p.tags.some(tag => policy.tags.includes(tag)))
      )
      .slice(0, limit);
  };

  const getBookmarkedPolicies = (bookmarkedIds: string[]): Policy[] => {
    return policies.filter(policy => bookmarkedIds.includes(policy.id));
  };

  return {
    policies,
    loading,
    error,
    getPolicyById,
    getRelatedPolicies,
    getBookmarkedPolicies
  };
}

export function useFilteredPolicies(policies: Policy[], filters: PolicyFilter) {
  const filteredAndSortedPolicies = useMemo(() => {
    let filtered = [...policies];

    // Apply search filter
    if (filters.searchQuery) {
      const searchLower = filters.searchQuery.toLowerCase();
      filtered = filtered.filter(policy =>
        policy.title.toLowerCase().includes(searchLower) ||
        policy.synopsis.toLowerCase().includes(searchLower) ||
        policy.tags.some(tag => tag.toLowerCase().includes(searchLower)) ||
        policy.subcategory.toLowerCase().includes(searchLower)
      );
    }

    // Apply category filter
    if (filters.categories.length > 0) {
      filtered = filtered.filter(policy =>
        filters.categories.includes(policy.category)
      );
    }

    // Apply language filter
    if (filters.languages.length > 0) {
      filtered = filtered.filter(policy =>
        filters.languages.includes(policy.language)
      );
    }

    // Apply date range filter
    if (filters.dateRange.start) {
      filtered = filtered.filter(policy =>
        new Date(policy.publishDate) >= new Date(filters.dateRange.start!)
      );
    }

    if (filters.dateRange.end) {
      filtered = filtered.filter(policy =>
        new Date(policy.publishDate) <= new Date(filters.dateRange.end!)
      );
    }

    // Apply sorting
    filtered.sort((a, b) => {
      let comparison = 0;
      
      switch (filters.sortBy) {
        case 'date':
          comparison = new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime();
          break;
        case 'title':
          comparison = a.title.localeCompare(b.title);
          break;
        case 'category':
          comparison = a.category.localeCompare(b.category);
          break;
        default:
          comparison = 0;
      }

      return filters.sortOrder === 'asc' ? comparison : -comparison;
    });

    return filtered;
  }, [policies, filters]);

  return filteredAndSortedPolicies;
}

export function usePagination<T>(items: T[], itemsPerPage: number = 9) {
  const [currentPage, setCurrentPage] = useState(1);

  const paginatedItems = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return items.slice(startIndex, endIndex);
  }, [items, currentPage, itemsPerPage]);

  const totalPages = Math.ceil(items.length / itemsPerPage);
  const hasNextPage = currentPage < totalPages;
  const hasPreviousPage = currentPage > 1;

  const goToPage = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const nextPage = () => {
    if (hasNextPage) {
      setCurrentPage(currentPage + 1);
    }
  };

  const previousPage = () => {
    if (hasPreviousPage) {
      setCurrentPage(currentPage - 1);
    }
  };

  const resetPagination = () => {
    setCurrentPage(1);
  };

  return {
    currentPage,
    totalPages,
    paginatedItems,
    hasNextPage,
    hasPreviousPage,
    goToPage,
    nextPage,
    previousPage,
    resetPagination
  };
}

export function useBookmarks() {
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem('policy-bookmarks');
    if (stored) {
      try {
        setBookmarkedIds(JSON.parse(stored));
      } catch (error) {
        console.error('Error parsing bookmarks:', error);
      }
    }
  }, []);

  const toggleBookmark = (policyId: string) => {
    setBookmarkedIds(prev => {
      const newBookmarks = prev.includes(policyId)
        ? prev.filter(id => id !== policyId)
        : [...prev, policyId];
      
      localStorage.setItem('policy-bookmarks', JSON.stringify(newBookmarks));
      return newBookmarks;
    });
  };

  const isBookmarked = (policyId: string) => {
    return bookmarkedIds.includes(policyId);
  };

  const clearBookmarks = () => {
    setBookmarkedIds([]);
    localStorage.removeItem('policy-bookmarks');
  };

  return {
    bookmarkedIds,
    toggleBookmark,
    isBookmarked,
    clearBookmarks
  };
}

export function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}