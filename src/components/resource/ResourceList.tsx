'use client';

import React, { useState, useMemo } from 'react';
import { ResourceCard } from './ResourceCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { 
  Search, 
  SortAsc, 
  SortDesc, 
  Grid, 
  List, 
  Filter,
  SlidersHorizontal
} from 'lucide-react';
import { Resource, ResourceType, ResourceFilters } from '@/types';

interface ResourceListProps {
  resources: Resource[];
  loading?: boolean;
  variant?: 'grid' | 'list';
  showFilters?: boolean;
  searchable?: boolean;
  sortable?: boolean;
  onView?: (resource: Resource) => void;
  onDownload?: (resource: Resource) => void;
  onFiltersChange?: (filters: ResourceFilters) => void;
}

export function ResourceList({
  resources,
  loading = false,
  variant = 'grid',
  showFilters = false,
  searchable = true,
  sortable = true,
  onView,
  onDownload,
  onFiltersChange
}: ResourceListProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'title' | 'date' | 'views' | 'downloads'>('date');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [displayVariant, setDisplayVariant] = useState<'grid' | 'list'>(variant);
  const [filters, setFilters] = useState<ResourceFilters>({});

  // Get unique values for filters
  const filterOptions = useMemo(() => {
    const types = [...new Set(resources.map(r => r.type))];
    const categories = [...new Set(resources.map(r => r.category))];
    const languages = [...new Set(resources.map(r => r.language))];
    const tags = [...new Set(resources.flatMap(r => r.tags))];
    const authors = [...new Set(resources.map(r => r.author).filter(Boolean))];
    const organizations = [...new Set(resources.map(r => r.organization).filter(Boolean))];

    return { types, categories, languages, tags, authors, organizations };
  }, [resources]);

  // Filter and sort resources
  const filteredAndSortedResources = useMemo(() => {
    let filtered = resources;

    // Apply search filter
    if (searchQuery) {
      filtered = filtered.filter(resource =>
        resource.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        resource.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        resource.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    }

    // Apply other filters
    if (filters.type && filters.type.length > 0) {
      filtered = filtered.filter(resource => filters.type!.includes(resource.type));
    }

    if (filters.category && filters.category.length > 0) {
      filtered = filtered.filter(resource => filters.category!.includes(resource.category));
    }

    if (filters.language && filters.language.length > 0) {
      filtered = filtered.filter(resource => filters.language!.includes(resource.language));
    }

    if (filters.tags && filters.tags.length > 0) {
      filtered = filtered.filter(resource =>
        filters.tags!.some(tag => resource.tags.includes(tag))
      );
    }

    if (filters.author && filters.author.length > 0) {
      filtered = filtered.filter(resource =>
        resource.author && filters.author!.includes(resource.author)
      );
    }

    if (filters.organization && filters.organization.length > 0) {
      filtered = filtered.filter(resource =>
        resource.organization && filters.organization!.includes(resource.organization)
      );
    }

    if (filters.downloaded !== undefined) {
      filtered = filtered.filter(resource => resource.isDownloaded === filters.downloaded);
    }

    if (filters.availableOffline !== undefined) {
      filtered = filtered.filter(resource => resource.isAvailableOffline === filters.availableOffline);
    }

    // Apply sorting
    filtered.sort((a, b) => {
      let comparison = 0;
      
      switch (sortBy) {
        case 'title':
          comparison = a.title.localeCompare(b.title);
          break;
        case 'date':
          comparison = new Date(a.publicationDate).getTime() - new Date(b.publicationDate).getTime();
          break;
        case 'views':
          comparison = a.viewCount - b.viewCount;
          break;
        case 'downloads':
          comparison = a.downloadCount - b.downloadCount;
          break;
      }
      
      return sortOrder === 'asc' ? comparison : -comparison;
    });

    return filtered;
  }, [resources, searchQuery, filters, sortBy, sortOrder]);

  const handleFilterChange = (newFilters: Partial<ResourceFilters>) => {
    const updatedFilters = { ...filters, ...newFilters };
    setFilters(updatedFilters);
    onFiltersChange?.(updatedFilters);
  };

  const clearFilters = () => {
    setFilters({});
    onFiltersChange?.({});
  };

  const toggleSortOrder = () => {
    setSortOrder(prev => prev === 'asc' ? 'desc' : 'asc');
  };

  const getActiveFilterCount = () => {
    return Object.values(filters).filter(value => 
      Array.isArray(value) ? value.length > 0 : value !== undefined
    ).length;
  };

  if (loading) {
    return (
      <div className="space-y-4">
        {Array.from({ length: 6 }).map((_, index) => (
          <div key={index} className="animate-pulse">
            <div className="bg-muted rounded-lg h-48"></div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Search and Controls */}
      {(searchable || sortable || showFilters) && (
        <div className="flex flex-col space-y-4">
          {/* Search Bar */}
          {searchable && (
            <div className="relative max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search resources..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          )}

          {/* Controls Row */}
          <div className="flex flex-wrap items-center gap-4">
            {/* Sort Controls */}
            {sortable && (
              <div className="flex items-center space-x-2">
                <Select value={sortBy} onValueChange={(value: any) => setSortBy(value)}>
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="title">Title</SelectItem>
                    <SelectItem value="date">Date</SelectItem>
                    <SelectItem value="views">Views</SelectItem>
                    <SelectItem value="downloads">Downloads</SelectItem>
                  </SelectContent>
                </Select>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={toggleSortOrder}
                >
                  {sortOrder === 'asc' ? <SortAsc className="h-4 w-4" /> : <SortDesc className="h-4 w-4" />}
                </Button>
              </div>
            )}

            {/* View Toggle */}
            <div className="flex items-center space-x-1 border rounded-md">
              <Button
                variant={displayVariant === 'grid' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setDisplayVariant('grid')}
              >
                <Grid className="h-4 w-4" />
              </Button>
              <Button
                variant={displayVariant === 'list' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setDisplayVariant('list')}
              >
                <List className="h-4 w-4" />
              </Button>
            </div>

            {/* Results Count */}
            <div className="text-sm text-muted-foreground">
              {filteredAndSortedResources.length} of {resources.length} resources
            </div>
          </div>

          {/* Filters */}
          {showFilters && (
            <div className="border rounded-lg p-4 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <SlidersHorizontal className="h-4 w-4" />
                  <span className="font-medium">Filters</span>
                  {getActiveFilterCount() > 0 && (
                    <Badge variant="secondary">{getActiveFilterCount()}</Badge>
                  )}
                </div>
                {getActiveFilterCount() > 0 && (
                  <Button variant="ghost" size="sm" onClick={clearFilters}>
                    Clear all
                  </Button>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {/* Type Filter */}
                <div>
                  <label className="text-sm font-medium mb-2 block">Type</label>
                  <Select
                    value={filters.type?.[0] || ''}
                    onValueChange={(value) => 
                      handleFilterChange({ type: value ? [value as ResourceType] : [] })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="All types" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="">All types</SelectItem>
                      {filterOptions.types.map((type) => (
                        <SelectItem key={type} value={type}>
                          {type}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Category Filter */}
                <div>
                  <label className="text-sm font-medium mb-2 block">Category</label>
                  <Select
                    value={filters.category?.[0] || ''}
                    onValueChange={(value) => 
                      handleFilterChange({ category: value ? [value] : [] })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="All categories" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="">All categories</SelectItem>
                      {filterOptions.categories.map((category) => (
                        <SelectItem key={category} value={category}>
                          {category}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Language Filter */}
                <div>
                  <label className="text-sm font-medium mb-2 block">Language</label>
                  <Select
                    value={filters.language?.[0] || ''}
                    onValueChange={(value) => 
                      handleFilterChange({ language: value ? [value] : [] })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="All languages" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="">All languages</SelectItem>
                      {filterOptions.languages.map((language) => (
                        <SelectItem key={language} value={language}>
                          {language}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Availability Filter */}
                <div>
                  <label className="text-sm font-medium mb-2 block">Availability</label>
                  <Select
                    value={
                      filters.availableOffline === true ? 'offline' :
                      filters.availableOffline === false ? 'online' : ''
                    }
                    onValueChange={(value) => 
                      handleFilterChange({ 
                        availableOffline: value === 'offline' ? true : value === 'online' ? false : undefined 
                      })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="All" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="">All</SelectItem>
                      <SelectItem value="offline">Available offline</SelectItem>
                      <SelectItem value="online">Online only</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Resource Grid/List */}
      {filteredAndSortedResources.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-muted-foreground">
            {searchQuery || getActiveFilterCount() > 0 
              ? 'No resources found matching your criteria.'
              : 'No resources available.'
            }
          </div>
          {(searchQuery || getActiveFilterCount() > 0) && (
            <Button variant="outline" className="mt-4" onClick={() => {
              setSearchQuery('');
              clearFilters();
            }}>
              Clear search and filters
            </Button>
          )}
        </div>
      ) : (
        <div className={
          displayVariant === 'grid' 
            ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
            : 'space-y-4'
        }>
          {filteredAndSortedResources.map((resource) => (
            <ResourceCard
              key={resource.id}
              resource={resource}
              variant={displayVariant}
              onView={onView}
              onDownload={onDownload}
            />
          ))}
        </div>
      )}
    </div>
  );
}