'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Search, Filter, X, ChevronDown, ChevronUp, RotateCcw, SlidersHorizontal } from 'lucide-react';
import { PolicyFilter as PolicyFilterType, PolicyFilterProps } from '../lib/types';
import { useIsMobile } from '@/hooks/use-mobile';

export function PolicyFilter({ 
  filters, 
  onFiltersChange, 
  availableCategories, 
  availableLanguages 
}: PolicyFilterProps) {
  const [isExpanded, setIsExpanded] = useState(true);
  const [searchInput, setSearchInput] = useState(filters.searchQuery);
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const isMobile = useIsMobile();

  const categories = [
    { id: 'research', label: 'Research', count: 4 },
    { id: 'programming', label: 'Programming', count: 4 },
    { id: 'operational', label: 'Operational', count: 6 },
    { id: 'financial', label: 'Financial', count: 3 },
    { id: 'environmental', label: 'Environmental', count: 3 }
  ];

  const languages = [
    { id: 'en', label: 'English', count: 20 },
    { id: 'ar', label: 'العربية', count: 0 },
    { id: 'ti', label: 'ትግርኛ', count: 0 }
  ];

  const sortOptions = [
    { value: 'date', label: 'Date' },
    { value: 'title', label: 'Title' },
    { value: 'category', label: 'Category' }
  ];

  const sortOrderOptions = [
    { value: 'desc', label: 'Newest First' },
    { value: 'asc', label: 'Oldest First' }
  ];

  const handleCategoryChange = (categoryId: string, checked: boolean) => {
    const newCategories = checked
      ? [...filters.categories, categoryId]
      : filters.categories.filter(c => c !== categoryId);
    
    onFiltersChange({
      ...filters,
      categories: newCategories
    });
  };

  const handleLanguageChange = (languageId: string, checked: boolean) => {
    const newLanguages = checked
      ? [...filters.languages, languageId]
      : filters.languages.filter(l => l !== languageId);
    
    onFiltersChange({
      ...filters,
      languages: newLanguages
    });
  };

  const handleSearchChange = (value: string) => {
    setSearchInput(value);
    onFiltersChange({
      ...filters,
      searchQuery: value
    });
  };

  const handleDateRangeChange = (field: 'start' | 'end', value: string) => {
    onFiltersChange({
      ...filters,
      dateRange: {
        ...filters.dateRange,
        [field]: value
      }
    });
  };

  const handleSortChange = (sortBy: 'date' | 'title' | 'category') => {
    onFiltersChange({
      ...filters,
      sortBy
    });
  };

  const handleSortOrderChange = (sortOrder: 'asc' | 'desc') => {
    onFiltersChange({
      ...filters,
      sortOrder
    });
  };

  const clearAllFilters = () => {
    setSearchInput('');
    onFiltersChange({
      categories: [],
      dateRange: {},
      languages: [],
      searchQuery: '',
      sortBy: 'date',
      sortOrder: 'desc'
    });
  };

  const removeCategory = (categoryId: string) => {
    handleCategoryChange(categoryId, false);
  };

  const removeLanguage = (languageId: string) => {
    handleLanguageChange(languageId, false);
  };

  const removeDateRange = () => {
    onFiltersChange({
      ...filters,
      dateRange: {}
    });
  };

  const activeFiltersCount = 
    filters.categories.length + 
    filters.languages.length + 
    (filters.searchQuery ? 1 : 0) +
    (filters.dateRange.start || filters.dateRange.end ? 1 : 0);

  // Mobile Filter Content
  const FilterContent = () => (
    <div className="space-y-4">
      {/* Sort Options */}
      <div className="space-y-3">
        <Label className="text-sm font-medium">Sort By</Label>
        <div className="flex gap-2">
          <Select 
            value={filters.sortBy} 
            onValueChange={handleSortChange}
          >
            <SelectTrigger className="flex-1">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {sortOptions.map(option => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          
          <Select 
            value={filters.sortOrder} 
            onValueChange={handleSortOrderChange}
          >
            <SelectTrigger className="flex-1">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {sortOrderOptions.map(option => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Categories */}
      <div className="space-y-3">
        <Label className="text-sm font-medium">Categories</Label>
        <div className="space-y-2">
          {categories.map(category => (
            <div key={category.id} className="flex items-center space-x-2">
              <Checkbox
                id={`category-${category.id}`}
                checked={filters.categories.includes(category.id)}
                onCheckedChange={(checked) => 
                  handleCategoryChange(category.id, checked as boolean)
                }
              />
              <Label 
                htmlFor={`category-${category.id}`} 
                className="text-sm font-normal cursor-pointer flex-1"
              >
                {category.label}
                <span className="text-muted-foreground ml-1">
                  ({category.count})
                </span>
              </Label>
            </div>
          ))}
        </div>
      </div>

      {/* Date Range */}
      <div className="space-y-3">
        <Label className="text-sm font-medium">Date Range</Label>
        <div className="grid grid-cols-2 gap-2">
          <div>
            <Label htmlFor="date-start" className="text-xs text-muted-foreground">
              From
            </Label>
            <Input
              id="date-start"
              type="date"
              value={filters.dateRange.start || ''}
              onChange={(e) => handleDateRangeChange('start', e.target.value)}
              className="text-sm"
            />
          </div>
          <div>
            <Label htmlFor="date-end" className="text-xs text-muted-foreground">
              To
            </Label>
            <Input
              id="date-end"
              type="date"
              value={filters.dateRange.end || ''}
              onChange={(e) => handleDateRangeChange('end', e.target.value)}
              className="text-sm"
            />
          </div>
        </div>
      </div>

      {/* Languages */}
      <div className="space-y-3">
        <Label className="text-sm font-medium">Languages</Label>
        <div className="space-y-2">
          {languages.map(language => (
            <div key={language.id} className="flex items-center space-x-2">
              <Checkbox
                id={`language-${language.id}`}
                checked={filters.languages.includes(language.id)}
                onCheckedChange={(checked) => 
                  handleLanguageChange(language.id, checked as boolean)
                }
                disabled={language.count === 0}
              />
              <Label 
                htmlFor={`language-${language.id}`} 
                className="text-sm font-normal cursor-pointer flex-1"
              >
                {language.label}
                <span className="text-muted-foreground ml-1">
                  ({language.count})
                </span>
              </Label>
            </div>
          ))}
        </div>
      </div>

      {/* Clear Filters */}
      <Button 
        variant="outline" 
        size="sm" 
        onClick={clearAllFilters}
        className="w-full"
        disabled={activeFiltersCount === 0}
      >
        <RotateCcw className="h-4 w-4 mr-2" />
        Clear All Filters
      </Button>
    </div>
  );

  // Mobile View
  if (isMobile) {
    return (
      <div className="space-y-4">
        {/* Search Bar */}
        <Card>
          <CardContent className="p-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Search policies..."
                value={searchInput}
                onChange={(e) => handleSearchChange(e.target.value)}
                className="pl-10 pr-4"
                aria-label="Search policies"
              />
            </div>
          </CardContent>
        </Card>

        {/* Mobile Filter Button */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsMobileFilterOpen(true)}
              className="flex items-center gap-2"
            >
              <SlidersHorizontal className="h-4 w-4" />
              Filters
              {activeFiltersCount > 0 && (
                <Badge variant="secondary" className="text-xs">
                  {activeFiltersCount}
                </Badge>
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Filter Sheet */}
        <Sheet open={isMobileFilterOpen} onOpenChange={setIsMobileFilterOpen}>
          <SheetContent side="left" className="w-full sm:w-80 overflow-y-auto">
            <SheetHeader>
              <SheetTitle className="flex items-center gap-2">
                <Filter className="h-5 w-5" />
                Filters
                {activeFiltersCount > 0 && (
                  <Badge variant="secondary" className="text-xs">
                    {activeFiltersCount}
                  </Badge>
                )}
              </SheetTitle>
            </SheetHeader>
            <div className="mt-6">
              <FilterContent />
            </div>
          </SheetContent>
        </Sheet>

        {/* Active Filters */}
        {activeFiltersCount > 0 && (
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">Active Filters</CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="flex flex-wrap gap-2">
                {filters.searchQuery && (
                  <Badge variant="secondary" className="flex items-center gap-1">
                    Search: {filters.searchQuery}
                    <button
                      onClick={() => handleSearchChange('')}
                      className="ml-1 hover:bg-muted-foreground/20 rounded-full p-0.5"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                )}
                
                {filters.categories.map(categoryId => {
                  const category = categories.find(c => c.id === categoryId);
                  return (
                    <Badge key={categoryId} variant="secondary" className="flex items-center gap-1">
                      {category?.label}
                      <button
                        onClick={() => removeCategory(categoryId)}
                        className="ml-1 hover:bg-muted-foreground/20 rounded-full p-0.5"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </Badge>
                  );
                })}
                
                {filters.languages.map(languageId => {
                  const language = languages.find(l => l.id === languageId);
                  return (
                    <Badge key={languageId} variant="secondary" className="flex items-center gap-1">
                      {language?.label}
                      <button
                        onClick={() => removeLanguage(languageId)}
                        className="ml-1 hover:bg-muted-foreground/20 rounded-full p-0.5"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </Badge>
                  );
                })}
                
                {(filters.dateRange.start || filters.dateRange.end) && (
                  <Badge variant="secondary" className="flex items-center gap-1">
                    Date Range
                    <button
                      onClick={removeDateRange}
                      className="ml-1 hover:bg-muted-foreground/20 rounded-full p-0.5"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                )}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Search Bar */}
      <Card>
        <CardContent className="p-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Search policies..."
              value={searchInput}
              onChange={(e) => handleSearchChange(e.target.value)}
              className="pl-10 pr-4"
              aria-label="Search policies"
            />
          </div>
        </CardContent>
      </Card>

      {/* Filters Card */}
      <Card>
        <Collapsible open={isExpanded} onOpenChange={setIsExpanded}>
          <CollapsibleTrigger asChild>
            <CardHeader className="pb-3 cursor-pointer hover:bg-muted/50 transition-colors">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Filter className="h-5 w-5" />
                  Filters
                  {activeFiltersCount > 0 && (
                    <Badge variant="secondary" className="text-xs">
                      {activeFiltersCount}
                    </Badge>
                  )}
                </CardTitle>
                {isExpanded ? (
                  <ChevronUp className="h-4 w-4" />
                ) : (
                  <ChevronDown className="h-4 w-4" />
                )}
              </div>
            </CardHeader>
          </CollapsibleTrigger>
          
          <CollapsibleContent>
            <CardContent className="space-y-6 pt-0">
              {/* Sort Options */}
              <div className="space-y-3">
                <Label className="text-sm font-medium">Sort By</Label>
                <div className="flex gap-2">
                  <Select 
                    value={filters.sortBy} 
                    onValueChange={handleSortChange}
                  >
                    <SelectTrigger className="flex-1">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {sortOptions.map(option => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  
                  <Select 
                    value={filters.sortOrder} 
                    onValueChange={handleSortOrderChange}
                  >
                    <SelectTrigger className="flex-1">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {sortOrderOptions.map(option => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Categories */}
              <div className="space-y-3">
                <Label className="text-sm font-medium">Categories</Label>
                <div className="space-y-2">
                  {categories.map(category => (
                    <div key={category.id} className="flex items-center space-x-2">
                      <Checkbox
                        id={`category-${category.id}`}
                        checked={filters.categories.includes(category.id)}
                        onCheckedChange={(checked) => 
                          handleCategoryChange(category.id, checked as boolean)
                        }
                      />
                      <Label 
                        htmlFor={`category-${category.id}`} 
                        className="text-sm font-normal cursor-pointer flex-1"
                      >
                        {category.label}
                        <span className="text-muted-foreground ml-1">
                          ({category.count})
                        </span>
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              {/* Date Range */}
              <div className="space-y-3">
                <Label className="text-sm font-medium">Date Range</Label>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <Label htmlFor="date-start" className="text-xs text-muted-foreground">
                      From
                    </Label>
                    <Input
                      id="date-start"
                      type="date"
                      value={filters.dateRange.start || ''}
                      onChange={(e) => handleDateRangeChange('start', e.target.value)}
                      className="text-sm"
                    />
                  </div>
                  <div>
                    <Label htmlFor="date-end" className="text-xs text-muted-foreground">
                      To
                    </Label>
                    <Input
                      id="date-end"
                      type="date"
                      value={filters.dateRange.end || ''}
                      onChange={(e) => handleDateRangeChange('end', e.target.value)}
                      className="text-sm"
                    />
                  </div>
                </div>
              </div>

              {/* Languages */}
              <div className="space-y-3">
                <Label className="text-sm font-medium">Languages</Label>
                <div className="space-y-2">
                  {languages.map(language => (
                    <div key={language.id} className="flex items-center space-x-2">
                      <Checkbox
                        id={`language-${language.id}`}
                        checked={filters.languages.includes(language.id)}
                        onCheckedChange={(checked) => 
                          handleLanguageChange(language.id, checked as boolean)
                        }
                        disabled={language.count === 0}
                      />
                      <Label 
                        htmlFor={`language-${language.id}`} 
                        className="text-sm font-normal cursor-pointer flex-1"
                      >
                        {language.label}
                        <span className="text-muted-foreground ml-1">
                          ({language.count})
                        </span>
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              {/* Clear Filters */}
              <Button 
                variant="outline" 
                size="sm" 
                onClick={clearAllFilters}
                className="w-full"
                disabled={activeFiltersCount === 0}
              >
                <RotateCcw className="h-4 w-4 mr-2" />
                Clear All Filters
              </Button>
            </CardContent>
          </CollapsibleContent>
        </Collapsible>
      </Card>

      {/* Active Filters */}
      {activeFiltersCount > 0 && (
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Active Filters</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="flex flex-wrap gap-2">
              {filters.searchQuery && (
                <Badge variant="secondary" className="flex items-center gap-1">
                  Search: {filters.searchQuery}
                  <button
                    onClick={() => handleSearchChange('')}
                    className="ml-1 hover:bg-muted-foreground/20 rounded-full p-0.5"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              )}
              
              {filters.categories.map(categoryId => {
                const category = categories.find(c => c.id === categoryId);
                return (
                  <Badge key={categoryId} variant="secondary" className="flex items-center gap-1">
                    {category?.label}
                    <button
                      onClick={() => removeCategory(categoryId)}
                      className="ml-1 hover:bg-muted-foreground/20 rounded-full p-0.5"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                );
              })}
              
              {filters.languages.map(languageId => {
                const language = languages.find(l => l.id === languageId);
                return (
                  <Badge key={languageId} variant="secondary" className="flex items-center gap-1">
                    {language?.label}
                    <button
                      onClick={() => removeLanguage(languageId)}
                      className="ml-1 hover:bg-muted-foreground/20 rounded-full p-0.5"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                );
              })}
              
              {(filters.dateRange.start || filters.dateRange.end) && (
                <Badge variant="secondary" className="flex items-center gap-1">
                  Date Range
                  <button
                    onClick={removeDateRange}
                    className="ml-1 hover:bg-muted-foreground/20 rounded-full p-0.5"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              )}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}