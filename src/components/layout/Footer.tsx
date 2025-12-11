'use client';

import React from 'react';
import Link from 'next/link';
import { useTranslation } from 'next-i18next';
import { Separator } from '@/components/ui/separator';

interface FooterProps {
  locale: string;
}

export function Footer({ locale }: FooterProps) {
  const { t } = useTranslation('common');

  const footerSections = [
    {
      title: 'Platform',
      links: [
        { href: `/${locale}/about`, label: t('about.title') },
        { href: `/${locale}/tools`, label: t('navigation.tools') },
        { href: `/${locale}/results`, label: t('navigation.results') },
        { href: `/${locale}/stories`, label: t('navigation.stories') },
      ],
    },
    {
      title: 'Resources',
      links: [
        { href: `/${locale}/resources?type=document`, label: t('resources.document') },
        { href: `/${locale}/resources?type=tool`, label: t('resources.tool') },
        { href: `/${locale}/resources?type=guidance`, label: t('resources.guidance') },
        { href: `/${locale}/resources?type=report`, label: t('resources.report') },
      ],
    },
    {
      title: 'Support',
      links: [
        { href: `/${locale}/help`, label: 'Help Center' },
        { href: `/${locale}/contact`, label: 'Contact Us' },
        { href: `/${locale}/feedback`, label: 'Feedback' },
        { href: `/${locale}/faq`, label: 'FAQ' },
      ],
    },
    {
      title: 'Legal',
      links: [
        { href: `/${locale}/privacy`, label: 'Privacy Policy' },
        { href: `/${locale}/terms`, label: 'Terms of Use' },
        { href: `/${locale}/accessibility`, label: 'Accessibility' },
        { href: `/${locale}/cookies`, label: 'Cookie Policy' },
      ],
    },
  ];

  return (
    <footer className="bg-muted/30 border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {footerSections.map((section) => (
            <div key={section.title}>
              <h3 className="font-semibold text-lg mb-4">{section.title}</h3>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-muted-foreground hover:text-foreground transition-colors text-sm"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <Separator className="my-8" />

        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="flex items-center space-x-2">
            <div className="w-6 h-6 bg-green-600 rounded-md flex items-center justify-center">
              <span className="text-white font-bold text-xs">RE</span>
            </div>
            <span className="text-sm text-muted-foreground">
              © 2024 Readiness Eritrea. All rights reserved.
            </span>
          </div>
          
          <div className="flex items-center space-x-4 text-sm text-muted-foreground">
            <span>Powered by Climate Technology Centre</span>
            <Separator orientation="vertical" className="h-4" />
            <span>v1.0.0</span>
          </div>
        </div>
      </div>
    </footer>
  );
}