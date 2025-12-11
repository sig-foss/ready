import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { SyncAction, SyncStatus, SyncProgress, SyncResult } from '@/types';

interface SyncStore {
  isOnline: boolean;
  lastSyncTime: Date | null;
  pendingActions: SyncAction[];
  syncProgress: SyncProgress | null;
  isSyncing: boolean;
  syncHistory: SyncResult[];
  
  setOnlineStatus: (status: boolean) => void;
  addPendingAction: (action: Omit<SyncAction, 'id' | 'timestamp' | 'status'>) => void;
  removePendingAction: (id: string) => void;
  updatePendingAction: (id: string, updates: Partial<SyncAction>) => void;
  clearPendingActions: () => void;
  setSyncProgress: (progress: SyncProgress | null) => void;
  setSyncing: (syncing: boolean) => void;
  setLastSyncTime: (time: Date | null) => void;
  addSyncResult: (result: SyncResult) => void;
  getPendingActionsCount: () => number;
}

export const useSyncStore = create<SyncStore>()(
  persist(
    (set, get) => ({
      isOnline: true,
      lastSyncTime: null,
      pendingActions: [],
      syncProgress: null,
      isSyncing: false,
      syncHistory: [],
      
      setOnlineStatus: (status: boolean) => {
        set({ isOnline: status });
      },
      
      addPendingAction: (action) => {
        const newAction: SyncAction = {
          ...action,
          id: generateId(),
          timestamp: new Date().toISOString(),
          status: SyncStatus.PENDING,
        };
        
        set(state => ({
          pendingActions: [...state.pendingActions, newAction],
        }));
      },
      
      removePendingAction: (id: string) => {
        set(state => ({
          pendingActions: state.pendingActions.filter(action => action.id !== id),
        }));
      },
      
      updatePendingAction: (id: string, updates: Partial<SyncAction>) => {
        set(state => ({
          pendingActions: state.pendingActions.map(action =>
            action.id === id ? { ...action, ...updates } : action
          ),
        }));
      },
      
      clearPendingActions: () => {
        set({ pendingActions: [] });
      },
      
      setSyncProgress: (progress: SyncProgress | null) => {
        set({ syncProgress: progress });
      },
      
      setSyncing: (syncing: boolean) => {
        set({ isSyncing: syncing });
      },
      
      setLastSyncTime: (time: Date | null) => {
        set({ lastSyncTime: time });
      },
      
      addSyncResult: (result: SyncResult) => {
        set(state => ({
          syncHistory: [result, ...state.syncHistory].slice(0, 50), // Keep last 50 sync results
        }));
      },
      
      getPendingActionsCount: () => {
        return get().pendingActions.length;
      },
    }),
    {
      name: 'sync-storage',
      partialize: (state) => ({
        lastSyncTime: state.lastSyncTime,
        pendingActions: state.pendingActions,
        syncHistory: state.syncHistory,
      }),
    }
  )
);

function generateId(): string {
  return Math.random().toString(36).substr(2, 9);
}