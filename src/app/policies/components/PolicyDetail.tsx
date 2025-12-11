'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@/components/ui/breadcrumb';
import { 
  Calendar, 
  Clock, 
  Tag, 
  FileText, 
  Share2, 
  Printer, 
  Bookmark,
  ExternalLink,
  Download,
  Eye,
  BookOpen,
  MessageSquare
} from 'lucide-react';
import { Policy, PolicyDetailProps } from '../lib/types';
import { getCategoryColor, getLanguageBadge } from '../lib/mockPolicies';

export function PolicyDetail({ policy, relatedPolicies }: PolicyDetailProps) {
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [activeTab, setActiveTab] = useState('synopsis');

  const handleBookmark = () => {
    setIsBookmarked(!isBookmarked);
    // In a real app, this would call a bookmark service
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: policy.title,
        text: policy.synopsis,
        url: window.location.href,
      });
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getFileIcon = (format: string) => {
    switch (format) {
      case 'PDF':
        return <FileText className="h-5 w-5 text-red-500" />;
      case 'DOC':
        return <FileText className="h-5 w-5 text-blue-500" />;
      case 'XLS':
        return <FileText className="h-5 w-5 text-green-500" />;
      default:
        return <FileText className="h-5 w-5 text-gray-500" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Breadcrumb Navigation */}
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink href="/policies">Policies</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink href={`/policies?category=${policy.category}`}>
              {policy.category.charAt(0).toUpperCase() + policy.category.slice(1)}
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage className="max-w-xs truncate">{policy.title}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      {/* Policy Header */}
      <Card>
        <CardHeader>
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <Badge 
                  variant="outline" 
                  className={`${getCategoryColor(policy.category)} text-sm font-medium`}
                >
                  {policy.category.charAt(0).toUpperCase() + policy.category.slice(1)}
                </Badge>
                <Badge 
                  variant="secondary" 
                  className={`${getLanguageBadge(policy.language)} text-sm`}
                >
                  {policy.language.toUpperCase()}
                </Badge>
                <Badge variant="outline" className="text-sm">
                  {policy.subcategory}
                </Badge>
              </div>
              
              <h1 className="text-2xl lg:text-3xl font-bold text-foreground mb-3 leading-tight">
                {policy.title}
              </h1>
              
              <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  <span>Published: {formatDate(policy.publishDate)}</span>
                </div>
                {policy.lastUpdated !== policy.publishDate && (
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    <span>Updated: {formatDate(policy.lastUpdated)}</span>
                  </div>
                )}
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={handleBookmark}
                className="flex items-center gap-2"
              >
                <Bookmark className={`h-4 w-4 ${isBookmarked ? 'fill-current' : ''}`} />
                {isBookmarked ? 'Bookmarked' : 'Bookmark'}
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={handleShare}
                className="flex items-center gap-2"
              >
                <Share2 className="h-4 w-4" />
                Share
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={handlePrint}
                className="flex items-center gap-2"
              >
                <Printer className="h-4 w-4" />
                Print
              </Button>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="synopsis" className="flex items-center gap-2">
                <Eye className="h-4 w-4" />
                Synopsis
              </TabsTrigger>
              <TabsTrigger value="commentary" className="flex items-center gap-2">
                <MessageSquare className="h-4 w-4" />
                Commentary
              </TabsTrigger>
              <TabsTrigger value="full-content" className="flex items-center gap-2">
                <BookOpen className="h-4 w-4" />
                Full Content
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="synopsis" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">Policy Synopsis</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="prose prose-sm max-w-none">
                    <p className="text-muted-foreground leading-relaxed">
                      {policy.synopsis}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="commentary" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">Policy Commentary</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="prose prose-sm max-w-none">
                    <p className="text-muted-foreground leading-relaxed">
                      {policy.commentary}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="full-content" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">Full Policy Content</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="prose prose-sm max-w-none">
                    {policy.fullContent ? (
                      <div className="text-muted-foreground leading-relaxed whitespace-pre-wrap">
                        {policy.fullContent}
                      </div>
                    ) : (
                      <p className="text-muted-foreground italic">
                        Full content is not available for this policy. Please download the complete document 
                        using the download links provided in the sidebar.
                      </p>
                    )}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Downloads */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Download className="h-5 w-5" />
                Downloads
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {policy.downloads.map((download) => (
                <div key={download.id} className="border rounded-lg p-3 hover:bg-muted/50 transition-colors">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3 flex-1">
                      {getFileIcon(download.format)}
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-sm leading-tight mb-1">
                          {download.title}
                        </h4>
                        <p className="text-xs text-muted-foreground">
                          {download.format} • {download.size}
                        </p>
                      </div>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex items-center gap-1"
                      asChild
                    >
                      <a href={download.url} download className="flex items-center gap-1">
                        <Download className="h-3 w-3" />
                        <span className="hidden sm:inline">Download</span>
                      </a>
                    </Button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Tags */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Tag className="h-5 w-5" />
                Tags
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {policy.tags.map((tag, index) => (
                  <Badge 
                    key={index} 
                    variant="secondary" 
                    className="text-xs"
                  >
                    {tag}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Policy Details */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Policy Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <dt className="text-sm font-medium text-muted-foreground">Category</dt>
                <dd className="text-sm capitalize">{policy.category}</dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-muted-foreground">Subcategory</dt>
                <dd className="text-sm">{policy.subcategory}</dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-muted-foreground">Language</dt>
                <dd className="text-sm">{policy.language.toUpperCase()}</dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-muted-foreground">Policy ID</dt>
                <dd className="text-sm font-mono">{policy.id}</dd>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Related Policies */}
      {relatedPolicies.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">Related Policies</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {relatedPolicies.map((relatedPolicy) => (
                <div key={relatedPolicy.id} className="border rounded-lg p-4 hover:bg-muted/50 transition-colors">
                  <div className="flex items-center gap-2 mb-2">
                    <Badge 
                      variant="outline" 
                      className={`${getCategoryColor(relatedPolicy.category)} text-xs`}
                    >
                      {relatedPolicy.category}
                    </Badge>
                    <Badge variant="secondary" className="text-xs">
                      {relatedPolicy.language.toUpperCase()}
                    </Badge>
                  </div>
                  <h3 className="font-medium text-sm leading-tight mb-2 line-clamp-2">
                    {relatedPolicy.title}
                  </h3>
                  <p className="text-xs text-muted-foreground mb-3 line-clamp-2">
                    {relatedPolicy.synopsis}
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full"
                    asChild
                  >
                    <a href={`/policies/${relatedPolicy.id}`} className="flex items-center gap-1">
                      <ExternalLink className="h-3 w-3" />
                      View Policy
                    </a>
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}