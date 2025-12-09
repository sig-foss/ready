export interface Resource {
  id: string;
  title: string;
  description: string;
  type: ResourceType;
  category: string;
  author?: string;
  organization?: string;
  publicationDate: string;
  lastModified: string;
  fileSize: number;
  fileType: string;
  downloadUrl: string;
  thumbnailUrl?: string;
  tags: string[];
  language: string;
  isDownloaded: boolean;
  isAvailableOffline: boolean;
  viewCount: number;
  downloadCount: number;
  rating?: number;
  summary?: string;
  tableOfContents?: TableOfContentsItem[];
}

export interface TableOfContentsItem {
  id: string;
  title: string;
  level: number;
  page?: number;
  children?: TableOfContentsItem[];
}

export enum ResourceType {
  DOCUMENT = 'document',
  TOOL = 'tool',
  GUIDANCE = 'guidance',
  REPORT = 'report',
  POLICY = 'policy',
  STORY = 'story',
  PUBLICATION = 'publication',
  PRESENTATION = 'presentation',
  DATASET = 'dataset',
  VIDEO = 'video',
  AUDIO = 'audio'
}

export interface ResourceFilters {
  type?: ResourceType[];
  category?: string[];
  dateRange?: {
    start: string;
    end: string;
  };
  language?: string[];
  tags?: string[];
  author?: string[];
  organization?: string[];
  downloaded?: boolean;
  availableOffline?: boolean;
}

export interface FilterOptions {
  types: ResourceType[];
  categories: string[];
  languages: string[];
  tags: string[];
  authors: string[];
  organizations: string[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  preferences: UserPreferences;
  lastLogin: string;
}

export enum UserRole {
  VIEWER = 'viewer',
  EDITOR = 'editor',
  ADMIN = 'admin'
}

export interface UserPreferences {
  language: string;
  theme: 'light' | 'dark' | 'system';
  autoSync: boolean;
  syncOverWiFiOnly: boolean;
  downloadQuality: 'low' | 'medium' | 'high';
  notifications: NotificationSettings;
}

export interface NotificationSettings {
  sync: boolean;
  updates: boolean;
  recommendations: boolean;
}

export interface SyncAction {
  id: string;
  type: SyncActionType;
  resourceId?: string;
  data?: any;
  timestamp: string;
  status: SyncStatus;
  errorMessage?: string;
}

export enum SyncActionType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  DOWNLOAD = 'download',
  UPLOAD = 'upload'
}

export enum SyncStatus {
  PENDING = 'pending',
  IN_PROGRESS = 'in_progress',
  COMPLETED = 'completed',
  FAILED = 'failed'
}

export interface SyncResult {
  success: boolean;
  syncedItems: number;
  failedItems: number;
  conflicts: SyncConflict[];
  timestamp: string;
  duration: number;
}

export interface SyncConflict {
  id: string;
  resourceId: string;
  type: ConflictType;
  localVersion: any;
  remoteVersion: any;
  resolution?: ConflictResolution;
}

export enum ConflictType {
  VERSION_CONFLICT = 'version_conflict',
  DELETED_CONFLICT = 'deleted_conflict',
  MODIFICATION_CONFLICT = 'modification_conflict'
}

export enum ConflictResolution {
  KEEP_LOCAL = 'keep_local',
  KEEP_REMOTE = 'keep_remote',
  MERGE = 'merge',
  MANUAL = 'manual'
}

export interface SyncProgress {
  totalItems: number;
  completedItems: number;
  currentOperation: string;
  estimatedTimeRemaining?: number;
  bytesTransferred: number;
  totalBytes: number;
}

export interface SearchResult {
  resources: Resource[];
  totalCount: number;
  facets: SearchFacet[];
  suggestions: string[];
  query: string;
  page: number;
  pageSize: number;
}

export interface SearchFacet {
  field: string;
  values: FacetValue[];
}

export interface FacetValue {
  value: string;
  count: number;
  selected: boolean;
}

export interface OfflineIndicator {
  isOnline: boolean;
  connectionType?: string;
  pendingSyncCount: number;
  lastSyncTime?: Date;
  nextSyncTime?: Date;
}

export interface NavigationItem {
  id: string;
  label: string;
  href: string;
  icon?: string;
  badge?: number;
  children?: NavigationItem[];
}

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface PaginationInfo {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  pageSize: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}