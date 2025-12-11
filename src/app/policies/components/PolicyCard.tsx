'use client';

import Link from 'next/link';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Calendar, Download, Eye, Bookmark, ExternalLink } from 'lucide-react';
import { Policy, PolicyCardProps } from '../lib/types';
import { getCategoryColor, getLanguageBadge } from '../lib/mockPolicies';
import { useState } from 'react';

export function PolicyCard({ policy, onBookmark, isBookmarked = false }: PolicyCardProps) {
  const [bookmarked, setBookmarked] = useState(isBookmarked);
  const [imageError, setImageError] = useState(false);

  const handleBookmark = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setBookmarked(!bookmarked);
    if (onBookmark) {
      onBookmark(policy.id);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const truncateSynopsis = (text: string, maxLength: number = 150) => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength).trim() + '...';
  };

  return (
    <Link href={`/policies/${policy.id}`}>
      <Card 
        className="h-full flex flex-col hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer group focus-within:ring-2 focus-within:ring-primary focus-within:ring-offset-2"
        role="article"
        aria-labelledby={`policy-title-${policy.id}`}
      >
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2" aria-label="Policy categories and language">
                <Badge 
                  variant="outline" 
                  className={`${getCategoryColor(policy.category)} text-xs font-medium`}
                  aria-label={`Category: ${policy.category}`}
                >
                  {policy.category}
                </Badge>
                <Badge 
                  variant="secondary" 
                  className={`${getLanguageBadge(policy.language)} text-xs`}
                  aria-label={`Language: ${policy.language.toUpperCase()}`}
                >
                  {policy.language.toUpperCase()}
                </Badge>
              </div>
              <h3 
                id={`policy-title-${policy.id}`}
                className="text-lg font-semibold line-clamp-2 group-hover:text-primary transition-colors"
              >
                {policy.title}
              </h3>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleBookmark}
              className="opacity-0 group-hover:opacity-100 transition-opacity"
              aria-label={bookmarked ? "Remove bookmark" : "Add bookmark"}
              aria-pressed={bookmarked}
            >
              <Bookmark 
                className={`h-4 w-4 ${bookmarked ? 'fill-current text-primary' : ''}`} 
              />
            </Button>
          </div>
        </CardHeader>

        <CardContent className="flex-1 pb-3">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Calendar className="h-4 w-4" aria-hidden="true" />
              <span aria-label={`Published date: ${formatDate(policy.publishDate)}`}>
                Published: {formatDate(policy.publishDate)}
              </span>
            </div>
            
            <p className="text-sm text-muted-foreground leading-relaxed" aria-label="Policy synopsis">
              {truncateSynopsis(policy.synopsis)}
            </p>

            {policy.downloads.length > 0 && (
              <div className="flex items-center gap-2 text-sm" aria-label={`${policy.downloads.length} downloads available`}>
                <Download className="h-4 w-4 text-primary" aria-hidden="true" />
                <span className="text-primary font-medium">
                  {policy.downloads.length} download{policy.downloads.length > 1 ? 's' : ''} available
                </span>
              </div>
            )}

            {policy.tags.length > 0 && (
              <div className="flex flex-wrap gap-1" aria-label="Policy tags">
                {policy.tags.slice(0, 3).map((tag, index) => (
                  <Badge 
                    key={index} 
                    variant="secondary" 
                    className="text-xs px-2 py-0.5"
                  >
                    {tag}
                  </Badge>
                ))}
                {policy.tags.length > 3 && (
                  <Badge variant="secondary" className="text-xs px-2 py-0.5">
                    +{policy.tags.length - 3}
                  </Badge>
                )}
              </div>
            )}
          </div>
        </CardContent>

        <CardFooter className="pt-0">
          <div className="flex items-center justify-between w-full">
            <Button 
              variant="outline" 
              size="sm" 
              className="flex items-center gap-2 group-hover:bg-primary group-hover:text-primary-foreground transition-colors"
              aria-label={`View details for ${policy.title}`}
            >
              <Eye className="h-4 w-4" />
              View Details
            </Button>
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              {policy.lastUpdated !== policy.publishDate && (
                <span aria-label={`Last updated: ${formatDate(policy.lastUpdated)}`}>
                  Updated: {formatDate(policy.lastUpdated)}
                </span>
              )}
            </div>
          </div>
        </CardFooter>
      </Card>
    </Link>
  );
}