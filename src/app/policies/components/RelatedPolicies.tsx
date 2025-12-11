'use client';

import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { ArrowRight, ExternalLink, FileText, Calendar, Tag } from 'lucide-react';
import { Policy } from '../lib/types';
import { getCategoryColor, getLanguageBadge } from '../lib/mockPolicies';

interface RelatedPoliciesProps {
  policies: Policy[];
  currentPolicyId: string;
  maxItems?: number;
  title?: string;
  showViewAll?: boolean;
}

export function RelatedPolicies({ 
  policies, 
  currentPolicyId, 
  maxItems = 6,
  title = "Related Policies",
  showViewAll = true 
}: RelatedPoliciesProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const truncateSynopsis = (text: string, maxLength: number = 120) => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength).trim() + '...';
  };

  const getRelationType = (policy: Policy, currentPolicy: Policy): string => {
    if (policy.category === currentPolicy.category) {
      return 'Same Category';
    }
    if (policy.tags.some(tag => currentPolicy.tags.includes(tag))) {
      return 'Similar Topics';
    }
    return 'Related Content';
  };

  if (policies.length === 0) {
    return null;
  }

  const displayPolicies = policies.slice(0, maxItems);

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-xl flex items-center gap-2">
            <FileText className="h-5 w-5" />
            {title}
          </CardTitle>
          {showViewAll && policies.length > maxItems && (
            <Button
              variant="outline"
              size="sm"
              asChild
            >
              <Link href="/policies" className="flex items-center gap-1">
                View All
                <ArrowRight className="h-3 w-3" />
              </Link>
            </Button>
          )}
        </div>
        <p className="text-sm text-muted-foreground">
          Explore related policies and frameworks that may be of interest
        </p>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {displayPolicies.map((policy) => {
            const currentPolicy = policies.find(p => p.id === currentPolicyId) || policies[0];
            const relationType = getRelationType(policy, currentPolicy);
            
            return (
              <div 
                key={policy.id} 
                className="border rounded-lg p-4 hover:bg-muted/50 transition-all duration-200 hover:shadow-md group"
              >
                {/* Header */}
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2 flex-wrap">
                    <Badge 
                      variant="outline" 
                      className={`${getCategoryColor(policy.category)} text-xs font-medium`}
                    >
                      {policy.category}
                    </Badge>
                    <Badge 
                      variant="secondary" 
                      className={`${getLanguageBadge(policy.language)} text-xs`}
                    >
                      {policy.language.toUpperCase()}
                    </Badge>
                  </div>
                  <Badge variant="outline" className="text-xs">
                    {relationType}
                  </Badge>
                </div>

                {/* Title */}
                <h3 className="font-semibold text-sm leading-tight mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                  <Link 
                    href={`/policies/${policy.id}`}
                    className="hover:underline"
                  >
                    {policy.title}
                  </Link>
                </h3>

                {/* Synopsis */}
                <p className="text-xs text-muted-foreground leading-relaxed mb-3 line-clamp-3">
                  {truncateSynopsis(policy.synopsis)}
                </p>

                {/* Metadata */}
                <div className="flex items-center justify-between text-xs text-muted-foreground mb-3">
                  <div className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    <span>{formatDate(policy.publishDate)}</span>
                  </div>
                  {policy.downloads.length > 0 && (
                    <div className="flex items-center gap-1">
                      <FileText className="h-3 w-3" />
                      <span>{policy.downloads.length} download{policy.downloads.length > 1 ? 's' : ''}</span>
                    </div>
                  )}
                </div>

                {/* Tags */}
                {policy.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1 mb-3">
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

                {/* Action Button */}
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors"
                  asChild
                >
                  <Link href={`/policies/${policy.id}`} className="flex items-center gap-2">
                    <ExternalLink className="h-3 w-3" />
                    View Policy
                  </Link>
                </Button>
              </div>
            );
          })}
        </div>

        {/* Show More/Less */}
        {policies.length > maxItems && (
          <>
            <Separator className="my-6" />
            <div className="text-center">
              <Button
                variant="outline"
                asChild
              >
                <Link href="/policies" className="flex items-center gap-2">
                  <FileText className="h-4 w-4" />
                  Browse All Policies ({policies.length})
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </>
        )}

        {/* Help Text */}
        <div className="mt-6 p-4 bg-muted/30 rounded-lg">
          <h4 className="font-medium text-sm mb-2">About Related Policies</h4>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Related policies are selected based on category similarity, shared topics, and thematic connections. 
            These policies may provide additional context, complementary frameworks, or alternative approaches 
            to climate finance and readiness support.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}