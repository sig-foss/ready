'use client';

import React, { useState } from 'react';
import { useTranslation } from 'next-i18next';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Alert, 
  AlertDescription, 
  AlertTitle 
} from '@/components/ui/alert';
import { 
  WifiOff, 
  Wifi, 
  Download, 
  Sync, 
  X, 
  Settings,
  AlertTriangle
} from 'lucide-react';
import { useOnlineStatus } from '@/hooks/use-online-status';
import { useSyncStore } from '@/store/syncStore';
import { useRouter } from 'next/router';

interface OfflineIndicatorProps {
  locale: string;
}

export function OfflineIndicator({ locale }: OfflineIndicatorProps) {
  const { t } = useTranslation('common');
  const router = useRouter();
  const { isOnline, connectionType } = useOnlineStatus();
  const { 
    pendingActions, 
    isSyncing, 
    lastSyncTime, 
    setSyncing,
    syncProgress 
  } = useSyncStore();
  const [showDetails, setShowDetails] = useState(false);

  const pendingCount = pendingActions.length;
  const hasPendingActions = pendingCount > 0;

  const handleSyncNow = async () => {
    if (!isOnline) return;
    
    setSyncing(true);
    try {
      // Simulate sync process
      await new Promise(resolve => setTimeout(resolve, 2000));
      // In real implementation, this would trigger actual sync
    } catch (error) {
      console.error('Sync failed:', error);
    } finally {
      setSyncing(false);
    }
  };

  const handleGoToSettings = () => {
    router.push(`/${locale}/settings`);
  };

  // Don't show anything when online and no pending actions
  if (isOnline && !hasPendingActions && !isSyncing) {
    return null;
  }

  return (
    <div className="fixed bottom-4 left-4 right-4 md:left-auto md:right-4 md:w-96 z-40">
      <Alert className={`${
        !isOnline 
          ? 'border-red-200 bg-red-50 dark:bg-red-950/20' 
          : hasPendingActions 
            ? 'border-yellow-200 bg-yellow-50 dark:bg-yellow-950/20'
            : 'border-green-200 bg-green-50 dark:bg-green-950/20'
      }`}>
        <div className="flex items-start space-x-3">
          <div className="flex-shrink-0">
            {!isOnline ? (
              <WifiOff className="h-4 w-4 text-red-600" />
            ) : hasPendingActions ? (
              <Download className="h-4 w-4 text-yellow-600" />
            ) : isSyncing ? (
              <Sync className="h-4 w-4 text-blue-600 animate-spin" />
            ) : (
              <Wifi className="h-4 w-4 text-green-600" />
            )}
          </div>
          
          <div className="flex-1 min-w-0">
            <AlertTitle className="text-sm font-medium">
              {!isOnline 
                ? t('sync.offlineMode')
                : hasPendingActions 
                  ? t('sync.pendingChanges')
                  : isSyncing 
                    ? t('sync.syncInProgress')
                    : t('sync.onlineMode')
              }
            </AlertTitle>
            
            <AlertDescription className="text-xs mt-1">
              {!isOnline ? (
                <>
                  You are currently offline. Some features may be limited.
                  {connectionType && (
                    <span className="block mt-1">
                      Connection: {connectionType}
                    </span>
                  )}
                </>
              ) : hasPendingActions ? (
                <>
                  {pendingCount} item{pendingCount !== 1 ? 's' : ''} pending synchronization.
                  {lastSyncTime && (
                    <span className="block mt-1">
                      Last sync: {new Date(lastSyncTime).toLocaleString()}
                    </span>
                  )}
                </>
              ) : isSyncing ? (
                <>
                  Synchronization in progress...
                  {syncProgress && (
                    <div className="mt-2">
                      <div className="flex justify-between text-xs mb-1">
                        <span>{syncProgress.completedItems}/{syncProgress.totalItems}</span>
                        <span>{Math.round((syncProgress.completedItems / syncProgress.totalItems) * 100)}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-1.5">
                        <div 
                          className="bg-blue-600 h-1.5 rounded-full transition-all duration-300"
                          style={{ width: `${(syncProgress.completedItems / syncProgress.totalItems) * 100}%` }}
                        />
                      </div>
                    </div>
                  )}
                </>
              ) : (
                'All changes synchronized successfully.'
              )}
            </AlertDescription>
            
            {showDetails && (
              <div className="mt-3 space-y-2 text-xs">
                {hasPendingActions && (
                  <div className="space-y-1">
                    <strong>Pending Actions:</strong>
                    {pendingActions.slice(0, 3).map((action) => (
                      <div key={action.id} className="flex items-center space-x-2 text-muted-foreground">
                        <span className="w-2 h-2 bg-yellow-500 rounded-full"></span>
                        <span>{action.type} - {action.resourceId}</span>
                      </div>
                    ))}
                    {pendingActions.length > 3 && (
                      <div className="text-muted-foreground">
                        ... and {pendingActions.length - 3} more
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
          
          <div className="flex items-center space-x-1">
            {hasPendingActions && isOnline && !isSyncing && (
              <Button
                size="sm"
                variant="outline"
                onClick={handleSyncNow}
                className="h-6 px-2 text-xs"
              >
                <Sync className="h-3 w-3 mr-1" />
                {t('sync.syncNow')}
              </Button>
            )}
            
            <Button
              size="sm"
              variant="ghost"
              onClick={() => setShowDetails(!showDetails)}
              className="h-6 w-6 p-0"
            >
              {showDetails ? <X className="h-3 w-3" /> : <AlertTriangle className="h-3 w-3" />}
            </Button>
          </div>
        </div>
      </Alert>
    </div>
  );
}