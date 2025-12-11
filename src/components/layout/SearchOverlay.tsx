'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/router';
import { useTranslation } from 'next-i18next';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { 
  Search, 
  X, 
  Clock, 
  TrendingUp, 
  FileText, 
  Tool, 
  BookOpen,
  Filter,
  ArrowRight
} from 'lucide-react';
import { Resource, ResourceType } from '@/types';

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  locale: string;
}

export function SearchOverlay({ isOpen, onClose, locale }: SearchOverlayProps) {
  const { t } = useTranslation('common');
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const [searchResults, setSearchResults] = useState<Resource[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  // Mock data for suggestions and recent searches
  const mockSuggestions = [
    'climate adaptation',
    'renewable energy',
    'water management',
    'agriculture',
    'disaster risk reduction',
    'capacity building',
    'policy framework',
    'technology transfer'
  ];

  const mockRecentSearches = [
    'climate finance',
    'solar energy',
    'drought resilience',
    'community engagement'
  ];

  const mockSearchResults: Resource[] = [
    {
      id: '1',
      title: 'National Adaptation Plan for Eritrea',
      description: 'Comprehensive framework for climate adaptation strategies and implementation.',
      type: ResourceType.POLICY,
      category: 'Policy',
      publicationDate: '2023-06-15',
      lastModified: '2023-06-15',
      fileSize: 2500000,
      fileType: 'PDF',
      downloadUrl: '/api/download/1',
      tags: ['adaptation', 'policy', 'national'],
      language: 'en',
      isDownloaded: true,
      isAvailableOffline: true,
      viewCount: 245,
      downloadCount: 89,
    },
    {
      id: '2',
      title: 'Renewable Energy Assessment Tool',
      description: 'Interactive tool for assessing renewable energy potential in different regions.',
      type: ResourceType.TOOL,
      category: 'Tools',
      publicationDate: '2023-08-22',
      lastModified: '2023-08-22',
      fileSize: 500000,
      fileType: 'HTML',
      downloadUrl: '/api/download/2',
      tags: ['renewable', 'energy', 'assessment'],
      language: 'en',
      isDownloaded: false,
      isAvailableOffline: false,
      viewCount: 156,
      downloadCount: 45,
    },
  ];

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    if (query.length > 2) {
      setIsSearching(true);
      // Simulate search delay
      const timer = setTimeout(() => {
        const filtered = mockSearchResults.filter(resource =>
          resource.title.toLowerCase().includes(query.toLowerCase()) ||
          resource.description.toLowerCase().includes(query.toLowerCase()) ||
          resource.tags.some(tag => tag.toLowerCase().includes(query.toLowerCase()))
        );
        setSearchResults(filtered);
        setIsSearching(false);
      }, 300);

      return () => clearTimeout(timer);
    } else {
      setSearchResults([]);
      setIsSearching(false);
    }
  }, [query]);

  useEffect(() => {
    setSuggestions(mockSuggestions);
    setRecentSearches(mockRecentSearches);
  }, []);

  const handleSearch = (searchQuery: string) => {
    if (searchQuery.trim()) {
      // Add to recent searches
      setRecentSearches(prev => [searchQuery, ...prev.filter(s => s !== searchQuery)].slice(0, 5));
      // Navigate to search results page
      router.push(`/${locale}/search?q=${encodeURIComponent(searchQuery)}`);
      onClose();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch(query);
    } else if (e.key === 'Escape') {
      onClose();
    }
  };

  const getResourceIcon = (type: ResourceType) => {
    switch (type) {
      case ResourceType.DOCUMENT:
      case ResourceType.POLICY:
        return <FileText className="h-4 w-4" />;
      case ResourceType.TOOL:
        return <Tool className="h-4 w-4" />;
      case ResourceType.GUIDANCE:
        return <BookOpen className="h-4 w-4" />;
      default:
        return <FileText className="h-4 w-4" />;
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm">
      <div className="flex flex-col h-full">
        {/* Search Header */}
        <div className="bg-background border-b p-4">
          <div className="container mx-auto flex items-center space-x-4">
            <div className="relative flex-1 max-w-2xl">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                ref={inputRef}
                type="text"
                placeholder={t('search.searchPlaceholder')}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleKeyDown}
                className="pl-12 pr-12 h-12 text-lg"
              />
              {query && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setQuery('')}
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 h-8 w-8 p-0"
                >
                  <X className="h-4 w-4" />
                </Button>
              )}
            </div>
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Search Content */}
        <div className="flex-1 overflow-hidden">
          <div className="container mx-auto h-full">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full p-4">
              {/* Main Results */}
              <div className="lg:col-span-2">
                {isSearching ? (
                  <div className="flex items-center justify-center h-64">
                    <div className="text-center">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
                      <p className="text-muted-foreground">{t('common.loading')}</p>
                    </div>
                  </div>
                ) : query.length > 2 ? (
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-semibold">
                        {t('search.searchResults')} ({searchResults.length})
                      </h3>
                      <Button variant="outline" size="sm">
                        <Filter className="h-4 w-4 mr-2" />
                        {t('filters.filter')}
                      </Button>
                    </div>
                    
                    <ScrollArea className="h-96">
                      {searchResults.length > 0 ? (
                        <div className="space-y-4">
                          {searchResults.map((result) => (
                            <div
                              key={result.id}
                              className="p-4 border rounded-lg hover:bg-muted/50 cursor-pointer transition-colors"
                              onClick={() => router.push(`/${locale}/resources/${result.id}`)}
                            >
                              <div className="flex items-start space-x-3">
                                <div className="mt-1">
                                  {getResourceIcon(result.type)}
                                </div>
                                <div className="flex-1 min-w-0">
                                  <h4 className="font-medium text-foreground mb-1">
                                    {result.title}
                                  </h4>
                                  <p className="text-sm text-muted-foreground mb-2 line-clamp-2">
                                    {result.description}
                                  </p>
                                  <div className="flex items-center space-x-2">
                                    <Badge variant="secondary" className="text-xs">
                                      {result.type}
                                    </Badge>
                                    <Badge variant="outline" className="text-xs">
                                      {result.category}
                                    </Badge>
                                    {result.isAvailableOffline && (
                                      <Badge variant="default" className="text-xs">
                                        {t('resources.availableOffline')}
                                      </Badge>
                                    )}
                                  </div>
                                </div>
                                <ArrowRight className="h-4 w-4 text-muted-foreground mt-1" />
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="text-center py-8">
                          <p className="text-muted-foreground">
                            {t('search.noResults')} "{query}"
                          </p>
                          <p className="text-sm text-muted-foreground mt-2">
                            {t('search.suggestions')}
                          </p>
                        </div>
                      )}
                    </ScrollArea>
                  </div>
                ) : (
                  <div>
                    <div className="mb-6">
                      <h3 className="text-lg font-semibold mb-4 flex items-center">
                        <TrendingUp className="h-5 w-5 mr-2" />
                        {t('search.suggestions')}
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {suggestions.map((suggestion) => (
                          <Badge
                            key={suggestion}
                            variant="secondary"
                            className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors"
                            onClick={() => handleSearch(suggestion)}
                          >
                            {suggestion}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <Separator className="my-6" />

                    <div>
                      <h3 className="text-lg font-semibold mb-4 flex items-center">
                        <Clock className="h-5 w-5 mr-2" />
                        {t('search.recentSearches')}
                      </h3>
                      <div className="space-y-2">
                        {recentSearches.map((search) => (
                          <div
                            key={search}
                            className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 cursor-pointer transition-colors"
                            onClick={() => handleSearch(search)}
                          >
                            <span className="text-sm">{search}</span>
                            <ArrowRight className="h-4 w-4 text-muted-foreground" />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Sidebar */}
              <div className="hidden lg:block">
                <div className="bg-muted/30 rounded-lg p-4">
                  <h3 className="font-semibold mb-4">{t('search.advancedSearch')}</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium mb-2 block">
                        {t('filters.category')}
                      </label>
                      <select className="w-full p-2 border rounded-md bg-background">
                        <option>{t('filters.allCategories')}</option>
                        <option>{t('home.readiness')}</option>
                        <option>{t('home.tools')}</option>
                        <option>{t('home.results')}</option>
                        <option>{t('home.policy')}</option>
                      </select>
                    </div>
                    
                    <div>
                      <label className="text-sm font-medium mb-2 block">
                        {t('filters.resourceType')}
                      </label>
                      <select className="w-full p-2 border rounded-md bg-background">
                        <option>{t('filters.all')}</option>
                        <option>{t('resources.document')}</option>
                        <option>{t('resources.tool')}</option>
                        <option>{t('resources.guidance')}</option>
                        <option>{t('resources.report')}</option>
                      </select>
                    </div>
                    
                    <div>
                      <label className="text-sm font-medium mb-2 block">
                        {t('filters.language')}
                      </label>
                      <select className="w-full p-2 border rounded-md bg-background">
                        <option>{t('filters.all')}</option>
                        <option>English</option>
                        <option>العربية</option>
                      </select>
                    </div>
                    
                    <Button className="w-full" onClick={() => handleSearch(query)}>
                      {t('search.searchIn')}
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}