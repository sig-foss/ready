'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Download, FileText, ExternalLink, Eye, Clock, CheckCircle } from 'lucide-react';
import { DownloadLink } from '../lib/types';

interface PolicyDownloadsProps {
  downloads: DownloadLink[];
  policyTitle: string;
}

export function PolicyDownloads({ downloads, policyTitle }: PolicyDownloadsProps) {
  const [downloadedFiles, setDownloadedFiles] = useState<Set<string>>(new Set());

  const handleDownload = (download: DownloadLink) => {
    // In a real app, this would trigger an actual download
    // For now, we'll simulate it and update the UI state
    setDownloadedFiles(prev => new Set(prev).add(download.id));
    
    // Simulate download
    const link = document.createElement('a');
    link.href = download.url;
    link.download = download.title;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handlePreview = (download: DownloadLink) => {
    // In a real app, this would open a preview modal or new tab
    window.open(download.url, '_blank');
  };

  const getFileIcon = (format: string) => {
    switch (format) {
      case 'PDF':
        return <FileText className="h-6 w-6 text-red-500" />;
      case 'DOC':
        return <FileText className="h-6 w-6 text-blue-500" />;
      case 'XLS':
        return <FileText className="h-6 w-6 text-green-500" />;
      default:
        return <FileText className="h-6 w-6 text-gray-500" />;
    }
  };

  const getFileColor = (format: string) => {
    switch (format) {
      case 'PDF':
        return 'bg-red-50 border-red-200 text-red-700';
      case 'DOC':
        return 'bg-blue-50 border-blue-200 text-blue-700';
      case 'XLS':
        return 'bg-green-50 border-green-200 text-green-700';
      default:
        return 'bg-gray-50 border-gray-200 text-gray-700';
    }
  };

  const formatFileSize = (size: string) => {
    return size;
  };

  const getDownloadStatus = (downloadId: string) => {
    return downloadedFiles.has(downloadId);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg flex items-center gap-2">
          <Download className="h-5 w-5" />
          Policy Downloads
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          Download official documents and resources for "{policyTitle}"
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        {downloads.length === 0 ? (
          <div className="text-center py-8">
            <FileText className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
            <h3 className="text-lg font-medium mb-2">No Downloads Available</h3>
            <p className="text-muted-foreground">
              Downloads for this policy will be available soon.
            </p>
          </div>
        ) : (
          <>
            {/* Download Summary */}
            <div className="bg-muted/30 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium">Download Summary</h4>
                  <p className="text-sm text-muted-foreground">
                    {downloads.length} file{downloads.length > 1 ? 's' : ''} available
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-muted-foreground">
                    Total size: ~{downloads.reduce((acc, d) => {
                      const size = parseFloat(d.size);
                      return acc + size;
                    }, 0).toFixed(1)} MB
                  </p>
                </div>
              </div>
            </div>

            <Separator />

            {/* Download List */}
            <div className="space-y-3">
              {downloads.map((download, index) => {
                const isDownloaded = getDownloadStatus(download.id);
                
                return (
                  <div 
                    key={download.id} 
                    className={`border rounded-lg p-4 transition-all duration-200 ${
                      isDownloaded 
                        ? 'bg-green-50 border-green-200' 
                        : 'hover:bg-muted/50 hover:border-muted-foreground/20'
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      {/* File Icon */}
                      <div className="flex-shrink-0">
                        {getFileIcon(download.format)}
                      </div>

                      {/* File Info */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <h3 className="font-medium text-sm leading-tight">
                            {download.title}
                          </h3>
                          {isDownloaded && (
                            <Badge variant="secondary" className="text-xs flex items-center gap-1">
                              <CheckCircle className="h-3 w-3" />
                              Downloaded
                            </Badge>
                          )}
                        </div>
                        
                        <div className="flex items-center gap-3 text-xs text-muted-foreground mb-3">
                          <Badge 
                            variant="outline" 
                            className={`${getFileColor(download.format)} text-xs`}
                          >
                            {download.format}
                          </Badge>
                          <span>{formatFileSize(download.size)}</span>
                          {isDownloaded && (
                            <span className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              Recently downloaded
                            </span>
                          )}
                        </div>

                        {/* Action Buttons */}
                        <div className="flex items-center gap-2">
                          <Button
                            variant={isDownloaded ? "secondary" : "default"}
                            size="sm"
                            onClick={() => handleDownload(download)}
                            className="flex items-center gap-2"
                          >
                            <Download className="h-3 w-3" />
                            {isDownloaded ? 'Download Again' : 'Download'}
                          </Button>
                          
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handlePreview(download)}
                            className="flex items-center gap-2"
                          >
                            <Eye className="h-3 w-3" />
                            Preview
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Download All Button */}
            {downloads.length > 1 && (
              <>
                <Separator />
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Download All Files</h4>
                    <p className="text-sm text-muted-foreground">
                      Get all {downloads.length} files in a single package
                    </p>
                  </div>
                  <Button
                    variant="outline"
                    onClick={() => {
                      downloads.forEach(download => {
                        setTimeout(() => handleDownload(download), 100);
                      });
                    }}
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Download All
                  </Button>
                </div>
              </>
            )}

            {/* Help Text */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h4 className="font-medium text-blue-900 mb-2">Download Information</h4>
              <ul className="text-sm text-blue-800 space-y-1">
                <li>• All documents are official GCF policy documents</li>
                <li>• PDF files require a PDF reader to view</li>
                <li>• DOC files can be opened in Microsoft Word or similar software</li>
                <li>• XLS files can be opened in Microsoft Excel or similar software</li>
                <li>• If you encounter any issues with downloads, please contact support</li>
              </ul>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}