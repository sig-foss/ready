'use client';

import { useState, useEffect } from 'react';
import { PolicyCard } from './components/PolicyCard';
import { PolicyFilter } from './components/PolicyFilter';
import { Pagination } from '@/components/ui/pagination';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';
import { FileText, Search, Filter, Grid, List } from 'lucide-react';
import { usePolicies, useFilteredPolicies, usePagination, useBookmarks } from './hooks/usePolicies';
import { PolicyFilter as PolicyFilterType } from './lib/types';

export default function PoliciesPage() {
  const { policies, loading, error, getBookmarkedPolicies } = usePolicies();
  const { toggleBookmark, isBookmarked } = useBookmarks();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showBookmarksOnly, setShowBookmarksOnly] = useState(false);
  
  const [filters, setFilters] = useState<PolicyFilterType>({
    categories: [],
    dateRange: {},
    languages: [],
    searchQuery: '',
    sortBy: 'date',
    sortOrder: 'desc'
  });

  // Filter policies based on current state
  const policiesToFilter = showBookmarksOnly 
    ? getBookmarkedPolicies(useBookmarks().bookmarkedIds)
    : policies;

  const filteredPolicies = useFilteredPolicies(policiesToFilter, filters);
  const {
    currentPage,
    totalPages,
    paginatedItems,
    hasNextPage,
    hasPreviousPage,
    goToPage,
    nextPage,
    previousPage
  } = usePagination(filteredPolicies, 9);

  // Reset pagination when filters change
  useEffect(() => {
    // This will be handled by the usePagination hook internally
  }, [filters, showBookmarksOnly]);

  const handleFiltersChange = (newFilters: PolicyFilterType) => {
    setFilters(newFilters);
  };

  const availableCategories = ['research', 'programming', 'operational', 'financial', 'environmental'];
  const availableLanguages = ['en', 'ar', 'ti'];

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Card className="max-w-2xl mx-auto">
          <CardContent className="p-8 text-center">
            <div className="text-red-500 mb-4">
              <FileText className="h-12 w-12 mx-auto mb-2" />
              <h2 className="text-xl font-semibold mb-2">Error Loading Policies</h2>
              <p className="text-muted-foreground">{error}</p>
            </div>
            <Button onClick={() => window.location.reload()}>
              Try Again
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">
              Climate Finance Policies
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl">
              Access comprehensive policies, frameworks, and guidelines from the Green Climate Fund 
              to support climate action in developing countries.
            </p>
          </div>
          
          <div className="flex items-center gap-2">
            <Button
              variant={showBookmarksOnly ? "default" : "outline"}
              size="sm"
              onClick={() => setShowBookmarksOnly(!showBookmarksOnly)}
              className="flex items-center gap-2"
            >
              <FileText className="h-4 w-4" />
              Bookmarks ({useBookmarks().bookmarkedIds.length})
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="flex flex-wrap gap-4 mt-6">
          <div className="flex items-center gap-2">
            <Badge variant="secondary">
              {policies.length} Total Policies
            </Badge>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="secondary">
              {filteredPolicies.length} Filtered Results
            </Badge>
          </div>
          {loading && (
            <div className="flex items-center gap-2">
              <Badge variant="outline">
                Loading...
              </Badge>
            </div>
          )}
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar Filters */}
        <aside className="lg:w-80 flex-shrink-0">
          <PolicyFilter
            filters={filters}
            onFiltersChange={handleFiltersChange}
            availableCategories={availableCategories}
            availableLanguages={availableLanguages}
          />
        </aside>

        {/* Main Content */}
        <main className="flex-1">
          {/* Toolbar */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">
                Showing {paginatedItems.length} of {filteredPolicies.length} policies
              </span>
            </div>
            
            <div className="flex items-center gap-2">
              <div className="flex items-center border rounded-md">
                <Button
                  variant={viewMode === 'grid' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('grid')}
                  className="rounded-r-none"
                >
                  <Grid className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === 'list' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('list')}
                  className="rounded-l-none"
                >
                  <List className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Loading State */}
          {loading && (
            <div className={`grid gap-6 ${
              viewMode === 'grid' 
                ? 'grid-cols-1 md:grid-cols-2 xl:grid-cols-3' 
                : 'grid-cols-1'
            }`}>
              {Array.from({ length: 6 }).map((_, index) => (
                <Card key={index} className="h-full">
                  <CardHeader>
                    <Skeleton className="h-4 w-20 mb-2" />
                    <Skeleton className="h-6 w-full mb-2" />
                    <Skeleton className="h-4 w-3/4" />
                  </CardHeader>
                  <CardContent>
                    <Skeleton className="h-4 w-full mb-2" />
                    <Skeleton className="h-4 w-full mb-2" />
                    <Skeleton className="h-4 w-2/3" />
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {/* Empty State */}
          {!loading && filteredPolicies.length === 0 && (
            <Card>
              <CardContent className="p-12 text-center">
                <Search className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                <h3 className="text-lg font-semibold mb-2">No policies found</h3>
                <p className="text-muted-foreground mb-4">
                  {showBookmarksOnly 
                    ? "You haven't bookmarked any policies yet."
                    : "Try adjusting your filters or search terms to find what you're looking for."
                  }
                </p>
                {!showBookmarksOnly && (
                  <Button
                    variant="outline"
                    onClick={() => setFilters({
                      categories: [],
                      dateRange: {},
                      languages: [],
                      searchQuery: '',
                      sortBy: 'date',
                      sortOrder: 'desc'
                    })}
                  >
                    Clear Filters
                  </Button>
                )}
              </CardContent>
            </Card>
          )}

          {/* Policies Grid/List */}
          {!loading && filteredPolicies.length > 0 && (
            <div className={`gap-6 ${
              viewMode === 'grid' 
                ? 'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3' 
                : 'space-y-6'
            }`}>
              {paginatedItems.map((policy) => (
                <PolicyCard
                  key={policy.id}
                  policy={policy}
                  onBookmark={toggleBookmark}
                  isBookmarked={isBookmarked(policy.id)}
                />
              ))}
            </div>
          )}

          {/* Pagination */}
          {!loading && filteredPolicies.length > 0 && totalPages > 1 && (
            <div className="mt-8 flex justify-center">
              <Pagination>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={previousPage}
                    disabled={!hasPreviousPage}
                  >
                    Previous
                  </Button>
                  
                  <div className="flex items-center gap-1">
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                      <Button
                        key={page}
                        variant={currentPage === page ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => goToPage(page)}
                        className="min-w-[40px]"
                      >
                        {page}
                      </Button>
                    ))}
                  </div>
                  
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={nextPage}
                    disabled={!hasNextPage}
                  >
                    Next
                  </Button>
                </div>
              </Pagination>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}