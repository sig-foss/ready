'use client';

import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  FileText, 
  Tool, 
  BookOpen, 
  Download, 
  Eye, 
  Clock, 
  Calendar,
  User,
  HardDrive,
  Wifi,
  WifiOff
} from 'lucide-react';
import { Resource, ResourceType } from '@/types';

interface ResourceCardProps {
  resource: Resource;
  variant?: 'grid' | 'list';
  showActions?: boolean;
  compact?: boolean;
  onView?: (resource: Resource) => void;
  onDownload?: (resource: Resource) => void;
}

export function ResourceCard({ 
  resource, 
  variant = 'grid', 
  showActions = true,
  compact = false,
  onView,
  onDownload 
}: ResourceCardProps) {
  const getResourceIcon = (type: ResourceType) => {
    switch (type) {
      case ResourceType.DOCUMENT:
      case ResourceType.POLICY:
      case ResourceType.REPORT:
      case ResourceType.PUBLICATION:
        return <FileText className="h-4 w-4" />;
      case ResourceType.TOOL:
        return <Tool className="h-4 w-4" />;
      case ResourceType.GUIDANCE:
        return <BookOpen className="h-4 w-4" />;
      case ResourceType.PRESENTATION:
        return <FileText className="h-4 w-4" />;
      case ResourceType.DATASET:
        return <HardDrive className="h-4 w-4" />;
      case ResourceType.VIDEO:
        return <Eye className="h-4 w-4" />;
      case ResourceType.AUDIO:
        return <FileText className="h-4 w-4" />;
      default:
        return <FileText className="h-4 w-4" />;
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const getTypeColor = (type: ResourceType) => {
    switch (type) {
      case ResourceType.POLICY:
        return 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400';
      case ResourceType.TOOL:
        return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400';
      case ResourceType.GUIDANCE:
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400';
      case ResourceType.REPORT:
        return 'bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-400';
      case ResourceType.STORY:
        return 'bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-400';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400';
    }
  };

  const handleView = () => {
    if (onView) {
      onView(resource);
    }
  };

  const handleDownload = () => {
    if (onDownload) {
      onDownload(resource);
    }
  };

  if (variant === 'list') {
    return (
      <Card className="hover:shadow-md transition-all duration-200">
        <CardContent className="p-4">
          <div className="flex items-start space-x-4">
            {/* Icon */}
            <div className="flex-shrink-0 mt-1">
              <div className={`p-2 rounded-lg ${getTypeColor(resource.type)}`}>
                {getResourceIcon(resource.type)}
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground mb-1 line-clamp-2 hover:text-green-600 transition-colors cursor-pointer">
                    {resource.title}
                  </h3>
                  <p className="text-sm text-muted-foreground line-clamp-2 mb-2">
                    {resource.description}
                  </p>
                </div>
              </div>

              {/* Metadata */}
              <div className="flex items-center space-x-4 text-xs text-muted-foreground mb-3">
                <span className="flex items-center">
                  <Calendar className="h-3 w-3 mr-1" />
                  {formatDate(resource.publicationDate)}
                </span>
                <span className="flex items-center">
                  <Eye className="h-3 w-3 mr-1" />
                  {resource.viewCount}
                </span>
                <span className="flex items-center">
                  <Download className="h-3 w-3 mr-1" />
                  {resource.downloadCount}
                </span>
                <span>{formatFileSize(resource.fileSize)}</span>
                {resource.isAvailableOffline && (
                  <span className="flex items-center text-green-600">
                    <Wifi className="h-3 w-3 mr-1" />
                    Offline
                  </span>
                )}
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-1 mb-3">
                {resource.tags.slice(0, 3).map((tag) => (
                  <Badge key={tag} variant="outline" className="text-xs">
                    {tag}
                  </Badge>
                ))}
                {resource.tags.length > 3 && (
                  <Badge variant="outline" className="text-xs">
                    +{resource.tags.length - 3}
                  </Badge>
                )}
              </div>

              {/* Actions */}
              {showActions && (
                <div className="flex space-x-2">
                  <Button size="sm" onClick={handleView}>
                    <Eye className="h-3 w-3 mr-1" />
                    View
                  </Button>
                  <Button size="sm" variant="outline" onClick={handleDownload}>
                    <Download className="h-3 w-3 mr-1" />
                    Download
                  </Button>
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className={`group hover:shadow-lg transition-all duration-200 hover:-translate-y-1 ${
      compact ? 'p-4' : ''
    }`}>
      {!compact && (
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-2">
                <Badge variant="secondary" className={`text-xs ${getTypeColor(resource.type)}`}>
                  <span className="flex items-center">
                    {getResourceIcon(resource.type)}
                    <span className="ml-1">{resource.type}</span>
                  </span>
                </Badge>
                <Badge variant="outline" className="text-xs">
                  {resource.category}
                </Badge>
                {resource.isAvailableOffline && (
                  <Badge variant="default" className="text-xs bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400">
                    <Wifi className="h-3 w-3 mr-1" />
                    Available Offline
                  </Badge>
                )}
              </div>
              <CardTitle className="text-lg line-clamp-2 group-hover:text-green-600 transition-colors cursor-pointer">
                {resource.title}
              </CardTitle>
            </div>
          </div>
          <CardDescription className="line-clamp-3">
            {resource.description}
          </CardDescription>
        </CardHeader>
      )}
      
      <CardContent className={compact ? 'p-0' : 'pt-0'}>
        {/* Author and Organization */}
        {(resource.author || resource.organization) && (
          <div className="flex items-center space-x-2 text-xs text-muted-foreground mb-3">
            {resource.author && (
              <span className="flex items-center">
                <User className="h-3 w-3 mr-1" />
                {resource.author}
              </span>
            )}
            {resource.organization && (
              <span>• {resource.organization}</span>
            )}
          </div>
        )}

        {/* Metadata */}
        <div className="flex items-center justify-between text-xs text-muted-foreground mb-4">
          <div className="flex items-center space-x-4">
            <span className="flex items-center">
              <Calendar className="h-3 w-3 mr-1" />
              {formatDate(resource.publicationDate)}
            </span>
            <span className="flex items-center">
              <Eye className="h-3 w-3 mr-1" />
              {resource.viewCount}
            </span>
            <span className="flex items-center">
              <Download className="h-3 w-3 mr-1" />
              {resource.downloadCount}
            </span>
          </div>
          <span>{formatFileSize(resource.fileSize)}</span>
        </div>
        
        {/* Tags */}
        {!compact && (
          <div className="flex flex-wrap gap-1 mb-4">
            {resource.tags.slice(0, 3).map((tag) => (
              <Badge key={tag} variant="outline" className="text-xs">
                {tag}
              </Badge>
            ))}
            {resource.tags.length > 3 && (
              <Badge variant="outline" className="text-xs">
                +{resource.tags.length - 3}
              </Badge>
            )}
          </div>
        )}
        
        {/* Actions */}
        {showActions && (
          <div className="flex space-x-2">
            <Button size="sm" className="flex-1" onClick={handleView}>
              <Eye className="h-3 w-3 mr-1" />
              View
            </Button>
            <Button size="sm" variant="outline" onClick={handleDownload}>
              <Download className="h-3 w-3 mr-1" />
              Download
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}