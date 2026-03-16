"use client";

import React from 'react';
import { usePathname } from 'next/navigation';
import { CMSLink } from '@/components/Link';
import type { Footer } from '@/payload-types';

export const FooterNav = ({ navItems }: { navItems: Footer['navItems'] }) => {
  const pathname = usePathname();

  const checkActive = (label?: string | null) => {
    if (!label) return false;
    const slug = label.toLowerCase().replace(/ /g, '_');
    const expectedPath = slug === 'home' ? '/' : `/${slug}`;
    return pathname === expectedPath;
  };

  return (
    <nav className="flex md:justify-center text-center text-sm flex-col md:flex-row gap-4 md:text-lg">
      {(navItems || []).map(({ link }, i) => (
        <CMSLink
          key={i}
          {...link}
          className={`text-white md:border-r md:border-gray-400 pr-4 last:border-r-0 rounded-none transition-colors ${
            checkActive(link.label) ? 'text-[#E6B31E]' : 'hover:text-[#E6B31E]'
          }`}
        />
      ))}
    </nav>
  );
};