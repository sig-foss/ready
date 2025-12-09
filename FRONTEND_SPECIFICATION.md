# Readiness Eritrea Knowledge Platform - Frontend Specification

## Overview
A comprehensive Next.js frontend specification for an offline/online content platform modeled after the GCF Knowledge Platform (https://knowledge.greenclimate.fund/) with hidden synchronization capabilities.

---

## 1. Architecture & Technology Stack

### Core Technologies
- **Framework**: Next.js 15 with App Router (TypeScript)
- **Styling**: TailwindCSS with custom design system
- **Internationalization**: next-i18next (English & Arabic)
- **UI Components**: Custom component library based on shadcn/ui
- **State Management**: Zustand for client state, TanStack Query for server state
- **Offline Support**: Service Workers + IndexedDB for caching
- **Icons**: Lucide React icon library

### Design System
- **Primary Colors**: Green palette matching GCF institutional branding
- **Typography**: Inter font family for English, Cairo for Arabic
- **Spacing**: 8px grid system with generous white space
- **Breakpoints**: sm(640px), md(768px), lg(1024px), xl(1280px), 2xl(1536px)

---

## 2. Project Structure

```
src/
├── app/                          # Next.js App Router
│   ├── [locale]/                # Internationalized routes
│   │   ├── (public)/            # Public route group
│   │   │   ├── page.tsx         # Home
│   │   │   ├── about/           # About Readiness Eritrea
│   │   │   ├── tools/           # Tools & Guidance
│   │   │   ├── results/         # Results & Reports
│   │   │   ├── stories/         # Success Stories
│   │   │   ├── policy/          # Policy Documents
│   │   │   ├── resources/       # Document Viewer
│   │   │   └── search/          # Search Results
│   │   ├── (dashboard)/         # Protected route group
│   │   │   ├── settings/        # User Settings
│   │   │   ├── admin/           # Admin Dashboard
│   │   │   └── sync/            # Hidden Sync Center
│   │   ├── layout.tsx           # Root layout
│   │   └── globals.css          # Global styles
│   └── api/                     # API routes
│       ├── resources/           # Resource management
│       ├── sync/                # Synchronization
│       └── search/              # Search functionality
├── components/                  # Reusable UI components
│   ├── layout/                  # Layout components
│   │   ├── NavigationBar.tsx
│   │   ├── Footer.tsx
│   │   ├── SearchOverlay.tsx
│   │   └── LanguageSwitcher.tsx
│   ├── resource/                # Resource-related components
│   │   ├── ResourceCard.tsx
│   │   ├── ResourceList.tsx
│   │   ├── DocumentViewer.tsx
│   │   └── ResourceFilters.tsx
│   ├── sync/                    # Sync components (hidden)
│   │   ├── SyncCenter.tsx
│   │   ├── SyncProgress.tsx
│   │   └── OfflineIndicator.tsx
│   ├── ui/                      # Base UI components
│   └── common/                  # Common utilities
├── hooks/                       # Custom React hooks
│   ├── useOfflineSync.ts
│   ├── useOnlineStatus.ts
│   ├── useLocalStorage.ts
│   └── useResourceCache.ts
├── lib/                         # Utility libraries
│   ├── api/                     # API client
│   ├── i18n/                    # Internationalization
│   ├── storage/                 # Local storage management
│   └── utils/                   # Helper functions
├── store/                       # State management
│   ├── syncStore.ts
│   ├── resourceStore.ts
│   └── userStore.ts
└── types/                       # TypeScript definitions
    ├── resource.ts
    ├── sync.ts
    └── api.ts
```

---

## 3. Navigation Structure

### Top Navigation (GCF-style)
```
[Logo] About Readiness Eritrea | Tools & Guidance | Results | Success Stories | Policy [Search Icon] [User Menu Icon]
```

### Navigation Behavior
- **Minimalist Design**: Clean typography with subtle hover effects
- **Hover Animation**: Underline animation from left to right
- **Mobile Responsive**: Hamburger menu on mobile devices
- **Search**: Full-screen overlay search (icon-only trigger)
- **User Menu**: Dropdown with Settings, Admin, and hidden Sync Center

### Hidden Navigation Elements
- **Sync Center**: Only accessible through User Menu → Settings → Sync Center
- **Admin Dashboard**: Only accessible to authenticated admin users
- **Offline Status**: Subtle indicator, not in main navigation

---

## 4. Page Specifications

### 4.1 Home Page
```typescript
interface HomePageProps {
  locale: string;
}

// Features:
// - Large hero banner with rotating featured content
// - Category cards (Readiness, Tools, Guidance, Policy, Results)
// - Featured resources grid
// - Latest updates section
// - Statistics dashboard
```

### 4.2 Tools & Guidance
```typescript
interface ToolsGuidancePageProps {
  locale: string;
  category?: string;
  filters?: ResourceFilters;
}

// Features:
// - Left sidebar with accordion filters
// - Resource grid with pagination
// - Category breadcrumbs
// - Advanced search options
// - Export functionality
```

### 4.3 Document Viewer
```typescript
interface DocumentViewerProps {
  resourceId: string;
  locale: string;
}

// Features:
// - PDF/HTML document rendering
// - Table of contents navigation
// - Download options
// - Related resources sidebar
// - Citation tools
```

### 4.4 Hidden Sync Center
```typescript
interface SyncCenterProps {
  locale: string;
}

// Features:
// - Sync status dashboard
// - Manual sync triggers
// - Offline package import/export
// - Conflict resolution
// - Bandwidth usage monitoring
```

---

## 5. Component Library

### 5.1 NavigationBar Component
```typescript
interface NavigationBarProps {
  locale: string;
  isOnline: boolean;
  user?: User;
}

// Features:
// - Sticky positioning
// - Responsive design
// - Language switcher integration
// - Search trigger
// - User menu dropdown
// - Offline status indicator
```

### 5.2 ResourceCard Component
```typescript
interface ResourceCardProps {
  resource: Resource;
  variant: 'grid' | 'list';
  showActions?: boolean;
  isOffline?: boolean;
}

// Features:
// - Thumbnail preview
// - Type-specific icons
// - Metadata display (date, size, format)
// - Download/view actions
// - Offline availability indicator
// - Hover effects
```

### 5.3 FilterSidebar Component
```typescript
interface FilterSidebarProps {
  filters: ResourceFilters;
  onFilterChange: (filters: ResourceFilters) => void;
  availableFilters: FilterOptions;
}

// Features:
// - Accordion-style collapsible sections
// - Multi-select checkboxes
// - Date range pickers
// - Search within filters
// - Clear all filters option
```

### 5.4 SearchOverlay Component
```typescript
interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  locale: string;
}

// Features:
// - Full-screen overlay
// - Real-time search suggestions
// - Recent searches
// - Advanced search options
// - Keyboard navigation
```

### 5.5 OfflineIndicator Component
```typescript
interface OfflineIndicatorProps {
  isOnline: boolean;
  pendingSyncCount: number;
  lastSyncTime?: Date;
}

// Features:
// - Subtle banner or icon
// - Sync status information
// - Manual sync trigger
// - Connection quality indicator
```

---

## 6. API Client Architecture

### 6.1 Local API Client
```typescript
class LocalAPIClient {
  // IndexedDB operations
  async getCachedResources(): Promise<Resource[]>;
  async cacheResource(resource: Resource): Promise<void>;
  async getOfflineQueue(): Promise<SyncAction[]>;
  
  // File system operations (if applicable)
  async downloadResource(url: string): Promise<Blob>;
  async saveToCache(data: Blob, key: string): Promise<void>;
}
```

### 6.2 Remote API Client
```typescript
class RemoteAPIClient {
  // Resource operations
  async fetchResources(filters: ResourceFilters): Promise<Resource[]>;
  async fetchResource(id: string): Promise<Resource>;
  async searchResources(query: string): Promise<Resource[]>;
  
  // Sync operations
  async syncMetadata(): Promise<SyncResult>;
  async uploadLocalChanges(): Promise<SyncResult>;
  
  // Authentication
  async authenticate(credentials: AuthCredentials): Promise<AuthResult>;
}
```

### 6.3 Unified API Client
```typescript
class APIClient {
  constructor(
    private localClient: LocalAPIClient,
    private remoteClient: RemoteAPIClient,
    private syncManager: SyncManager
  ) {}
  
  async getResources(filters: ResourceFilters): Promise<Resource[]> {
    // Try local cache first
    // Fall back to remote if online
    // Merge results intelligently
  }
}
```

---

## 7. Offline/Online Sync System

### 7.1 Sync Manager
```typescript
class SyncManager {
  // Auto-sync on connectivity change
  // Conflict resolution strategies
  // Bandwidth-aware syncing
  // Progress tracking
  // Error handling and retry logic
}
```

### 7.2 Offline Storage Strategy
```typescript
interface OfflineStorage {
  // IndexedDB for metadata
  // Cache API for documents
  // LocalStorage for user preferences
  // Service Worker for intercepting requests
}
```

### 7.3 Sync Workflow
1. **Detection**: Monitor online/offline status
2. **Queuing**: Queue user actions when offline
3. **Conflict Resolution**: Handle conflicting changes
4. **Progress Tracking**: Show sync progress to users
5. **Error Recovery**: Handle sync failures gracefully

---

## 8. Internationalization (i18n)

### 8.1 Configuration
```typescript
// next-i18next.config.js
module.exports = {
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'ar'],
    localePath: './i18n/locales',
    localeDetection: true,
  },
  reloadOnPrerender: process.env.NODE_ENV === 'development',
};
```

### 8.2 Locale Files Structure
```
i18n/
├── locales/
│   ├── en/
│   │   ├── common.json
│   │   ├── navigation.json
│   │   ├── resources.json
│   │   ├── filters.json
│   │   └── sync.json
│   └── ar/
│       ├── common.json
│       ├── navigation.json
│       ├── resources.json
│       ├── filters.json
│       └── sync.json
└── index.ts
```

### 8.3 RTL Support
- CSS logical properties for layout
- Automatic text direction switching
- Icon mirroring for RTL
- Proper spacing adjustments

---

## 9. State Management

### 9.1 Sync Store (Zustand)
```typescript
interface SyncStore {
  isOnline: boolean;
  lastSyncTime: Date | null;
  pendingActions: SyncAction[];
  syncProgress: SyncProgress;
  
  // Actions
  setOnlineStatus: (status: boolean) => void;
  addPendingAction: (action: SyncAction) => void;
  startSync: () => Promise<void>;
  clearPendingActions: () => void;
}
```

### 9.2 Resource Store (Zustand)
```typescript
interface ResourceStore {
  resources: Resource[];
  filters: ResourceFilters;
  searchQuery: string;
  
  // Actions
  setResources: (resources: Resource[]) => void;
  updateFilters: (filters: Partial<ResourceFilters>) => void;
  setSearchQuery: (query: string) => void;
  clearFilters: () => void;
}
```

---

## 10. Performance Optimization

### 10.1 Code Splitting
- Route-based splitting with Next.js dynamic imports
- Component-level lazy loading
- Vendor chunk optimization

### 10.2 Caching Strategy
- Service Worker for API response caching
- Image optimization with Next.js Image component
- Resource preloading for critical content

### 10.3 Bundle Optimization
- Tree shaking for unused code
- Dynamic imports for large libraries
- Compression and minification

---

## 11. Accessibility (WCAG 2.1 AA)

### 11.1 Keyboard Navigation
- Tab order management
- Skip links for main content
- Focus indicators
- Keyboard shortcuts for common actions

### 11.2 Screen Reader Support
- Semantic HTML structure
- ARIA labels and descriptions
- Live regions for dynamic content
- Alternative text for images

### 11.3 Visual Accessibility
- High contrast mode support
- Text resizing compatibility
- Color blindness considerations
- Motion reduction preferences

---

## 12. Mobile Responsiveness

### 12.1 Breakpoint Strategy
- Mobile-first approach
- Touch-friendly targets (44px minimum)
- Swipe gestures for navigation
- Responsive typography

### 12.2 Mobile-Specific Features
- Pull-to-refresh for content
- Offline-first mobile experience
- Touch-optimized filters
- Mobile document viewer

---

## 13. Security Considerations

### 13.1 Content Security
- XSS prevention with proper sanitization
- CSP headers configuration
- Secure cookie handling
- Input validation and sanitization

### 13.2 Data Protection
- Encrypted local storage
- Secure API communication
- User data anonymization
- GDPR compliance considerations

---

## 14. Testing Strategy

### 14.1 Unit Testing
- Component testing with Jest + React Testing Library
- Hook testing utilities
- API client mocking
- Store state testing

### 14.2 Integration Testing
- End-to-end user flows
- Offline/online sync scenarios
- Cross-browser compatibility
- Mobile device testing

### 14.3 Performance Testing
- Bundle size analysis
- Load time optimization
- Memory leak detection
- Offline performance metrics

---

## 15. Deployment & DevOps

### 15.1 Build Configuration
- Environment-specific builds
- Asset optimization pipeline
- Service Worker registration
- Progressive Web App features

### 15.2 Monitoring
- Error tracking and reporting
- Performance metrics collection
- User behavior analytics
- Sync status monitoring

---

## Implementation Priority

### Phase 1: Core Platform
1. Basic navigation and layout
2. Home page implementation
3. Resource browsing and search
4. Document viewer
5. Basic responsive design

### Phase 2: Advanced Features
1. Advanced filtering and search
2. User authentication
3. Admin dashboard
4. Content management features

### Phase 3: Offline & Sync
1. Service Worker implementation
2. Local storage management
3. Sync center (hidden)
4. Offline queue management
5. Conflict resolution

### Phase 4: Polish & Optimization
1. Performance optimization
2. Accessibility improvements
3. Advanced animations
4. Error handling improvements
5. Documentation and testing

---

This specification provides a comprehensive foundation for building a professional knowledge platform that matches the GCF Knowledge Base's design and functionality while incorporating robust offline/online synchronization capabilities.