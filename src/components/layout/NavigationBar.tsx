'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useTranslation } from 'next-i18next';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { 
  Search, 
  Menu, 
  Settings, 
  User, 
  LogOut, 
  Globe, 
  Wifi, 
  WifiOff,
  Download,
  Sync 
} from 'lucide-react';
import { useOnlineStatus } from '@/hooks/use-online-status';
import { useUserStore } from '@/store/userStore';
import { useSyncStore } from '@/store/syncStore';

interface NavigationBarProps {
  locale: string;
}

export function NavigationBar({ locale }: NavigationBarProps) {
  const { t } = useTranslation('common');
  const router = useRouter();
  const { isOnline } = useOnlineStatus();
  const { user, isAuthenticated, logout } = useUserStore();
  const { pendingActions, isSyncing } = useSyncStore();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navigationItems = [
    { href: `/${locale}/about`, label: t('navigation.about') },
    { href: `/${locale}/tools`, label: t('navigation.tools') },
    { href: `/${locale}/results`, label: t('navigation.results') },
    { href: `/${locale}/stories`, label: t('navigation.stories') },
    { href: `/${locale}/policies`, label: t('navigation.policies') },
  ];

  const handleLanguageChange = (newLocale: string) => {
    const currentPath = router.asPath;
    router.push(currentPath, currentPath, { locale: newLocale });
  };

  const handleLogout = () => {
    logout();
    router.push(`/${locale}`);
  };

  const pendingSyncCount = pendingActions.length;

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo and Main Navigation */}
        <div className="flex items-center space-x-8">
          <Link href={`/${locale}`} className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-green-600 rounded-md flex items-center justify-center">
              <span className="text-white font-bold text-sm">RE</span>
            </div>
            <span className="font-semibold text-lg hidden sm:inline-block">
              Readiness Eritrea
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            {navigationItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors relative group"
              >
                {item.label}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-green-600 transition-all duration-200 group-hover:w-full"></span>
              </Link>
            ))}
          </nav>
        </div>

        {/* Right Side Actions */}
        <div className="flex items-center space-x-2">
          {/* Search Button */}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsSearchOpen(true)}
            className="hidden sm:flex"
          >
            <Search className="h-4 w-4" />
            <span className="sr-only">{t('navigation.search')}</span>
          </Button>

          {/* Online Status Indicator */}
          <div className="hidden sm:flex items-center space-x-1 text-xs text-muted-foreground">
            {isOnline ? (
              <Wifi className="h-3 w-3 text-green-600" />
            ) : (
              <WifiOff className="h-3 w-3 text-red-600" />
            )}
            <span className="hidden md:inline">
              {isOnline ? t('common.online') : t('common.offline')}
            </span>
          </div>

          {/* Language Switcher */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm">
                <Globe className="h-4 w-4" />
                <span className="sr-only">{t('navigation.language')}</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => handleLanguageChange('en')}>
                English
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleLanguageChange('ar')}>
                العربية
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* User Menu */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm">
                <Avatar className="h-6 w-6">
                  <AvatarImage src={user?.avatar} />
                  <AvatarFallback>
                    <User className="h-3 w-3" />
                  </AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuItem asChild>
                <Link href={`/${locale}/settings`}>
                  <Settings className="mr-2 h-4 w-4" />
                  {t('navigation.settings')}
                </Link>
              </DropdownMenuItem>
              
              {user?.role === 'admin' && (
                <DropdownMenuItem asChild>
                  <Link href={`/${locale}/admin`}>
                    <User className="mr-2 h-4 w-4" />
                    {t('navigation.admin')}
                  </Link>
                </DropdownMenuItem>
              )}
              
              <DropdownMenuSeparator />
              
              <DropdownMenuItem asChild>
                <Link href={`/${locale}/sync`}>
                  <Sync className="mr-2 h-4 w-4" />
                  {t('navigation.syncCenter')}
                  {pendingSyncCount > 0 && (
                    <Badge variant="destructive" className="ml-auto">
                      {pendingSyncCount}
                    </Badge>
                  )}
                </Link>
              </DropdownMenuItem>
              
              <DropdownMenuSeparator />
              
              <DropdownMenuItem onClick={handleLogout}>
                <LogOut className="mr-2 h-4 w-4" />
                {t('common.logout')}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Mobile Menu */}
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="sm" className="md:hidden">
                <Menu className="h-4 w-4" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-80">
              <div className="flex flex-col space-y-4 mt-8">
                <Link href={`/${locale}/search`} className="flex items-center space-x-2">
                  <Search className="h-4 w-4" />
                  <span>{t('navigation.search')}</span>
                </Link>
                
                {navigationItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-sm font-medium"
                  >
                    {item.label}
                  </Link>
                ))}
                
                <div className="border-t pt-4">
                  <Link href={`/${locale}/settings`} className="flex items-center space-x-2">
                    <Settings className="h-4 w-4" />
                    <span>{t('navigation.settings')}</span>
                  </Link>
                  
                  <Link href={`/${locale}/sync`} className="flex items-center space-x-2 mt-2">
                    <Sync className="h-4 w-4" />
                    <span>{t('navigation.syncCenter')}</span>
                    {pendingSyncCount > 0 && (
                      <Badge variant="destructive">{pendingSyncCount}</Badge>
                    )}
                  </Link>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>

      {/* Mobile Search Bar */}
      <div className="md:hidden border-t px-4 py-2">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder={t('search.searchPlaceholder')}
            className="pl-10"
            onClick={() => setIsSearchOpen(true)}
            readOnly
          />
        </div>
      </div>
    </header>
  );
}