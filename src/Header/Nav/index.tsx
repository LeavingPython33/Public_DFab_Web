'use client'

import React, { useEffect, useState } from 'react'

import type { Header as HeaderType } from '@/payload-types'
import { usePathname } from 'next/navigation'

import { CMSLink } from '@/components/Link'
import Link from 'next/link'
import { ChevronDown, Currency, Menu, SearchIcon, X } from 'lucide-react'
import { cn } from '@/utilities/ui'

export const HeaderNav: React.FC<{ data: HeaderType }> = ({ data }) => {
  const [isOpen, setIsOpen] = useState(false)
  const [activeMobileDropdown, setActiveMobileDropdown] = useState<string | null>(null)
  const pathname = usePathname()
  const navItems = data?.navItems || []

  // useEffect to lock/unlock scroll
  useEffect(() => {
    if (isOpen) {
      document.body.classList.add('overflow-hidden')
    } else {
      document.body.classList.remove('overflow-hidden')
    }

    // Cleanup function to ensure scroll is restored if component unmounts
    return () => {
      document.body.classList.remove('overflow-hidden')
    }
  }, [isOpen])

  // Helper to check if link is active based on label
  const checkActive = (label?: string | null) => {
    if (!label) return false;
    const slug = label?.toLowerCase().replace(/ /g, '_') || ''
    const expectedPath = slug === 'home' ? '/home' : `/${slug}`
    return pathname === expectedPath
  }

  return (
    <div className="flex items-center text-black">
      {/* Desktop Navigation (Hidden on Mobile) */}
      <nav className="hidden md:flex items-center gap-3">
        {navItems.map((item, i) => {
          const currentLabel = item.isDropdown ? (item.label ?? '') : (item.link?.label ?? '');

          if (item.isDropdown) {
            return (
              <div key={i} className="relative group h-full md:border-r md:border-gray-400 pr-3 last:border-r-0 rounded-none">
                <button className="flex items-center gap-1 text-lg font-extrabold hover:text-[#E6B31E] transition-colors">
                  {item.label}
                  <ChevronDown className="w-4 h-4 group-hover:rotate-180 transition-transform" />
                </button>
                {/* Desktop Dropdown Menu */}
                <div className="absolute top-8 -mt-1 left-0 border-black border-2 hidden group-hover:flex flex-col bg-white rounded-xl shadow-xl min-w-[200px] z-50 p-2 
                  overflow-hidden animate-in fade-in slide-in-from-top-2">
                  {item.menuItems?.map((sub, j) => (
                    <CMSLink
                      key={j}
                      {...sub.link}
                      className="p-3 hover:bg-[#E6B31E]/10 hover:text-[#E6B31E] rounded-lg transition-colors font-bold text-sm"
                    />
                  ))}
                </div>
              </div>
            )
          }

          return (
            <CMSLink
              key={i}
              {...item.link}
              className={cn(
                "text-lg font-extrabold transition-colors md:border-r md:border-gray-400 pr-3 last:border-r-0 rounded-none",
                checkActive(currentLabel) ? 'text-[#E6B31E]' : 'hover:text-[#E6B31E]'
              )}
            />
          )
        })}
      </nav>
      
      {/* Icons: Search and Toggle */}
      <div className="flex items-center gap-4 z-50">
        <Link href="/search">
          <span className="sr-only">Search</span>
          <SearchIcon className="w-5 text-primary" />
        </Link>

        {/* Hamburger Button (Only visible on mobile) */}
        <button 
          className="md:hidden text-primary p-1" 
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Menu"
        >
          {isOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
        </button>
      </div>
      
      {/* Mobile Dropdown Overlay */}
      <div className={`absolute left-0 -top-0 pt-16 min-h-screen w-full text-black text-center bg-card z-40 md:hidden transition-all duration-500 ease-in-out shadow-lg transform ${
        isOpen ? 'opacity-100 translate-y-0 visible pointer-events-auto' : 'opacity-0 -translate-y-4 invisible pointer-events-none'}`}>
        <div className="flex flex-col p-6 gap-2">
          {navItems.map((item, i) => {
            const currentLabel = item.isDropdown ? (item.label ?? '') : (item.link?.label ?? '');

            if (item.isDropdown) {
              const isSubOpen = activeMobileDropdown === item.label

              return (
                <div key={i} className="flex flex-col ">
                  <button 
                    onClick={() => setActiveMobileDropdown(isSubOpen ? null : (item.label || ''))}
                    className="flex justify-center items-center py-3 text-2xl font-extrabold border-b border-gray-100 hover:text-[#E6B31E]"
                  >
                    {item.label}
                    <ChevronDown className={cn("transition-transform", isSubOpen && "rotate-180")} />
                  </button>
                  <div className={cn(
                    "flex flex-col gap-2 overflow-hidden transition-all bg-gray-50 rounded-xl",
                    isSubOpen ? "max-h-96 p-4 mt-2" : "max-h-0"
                  )}>
                    {item.menuItems?.map((sub, j) => (
                      <div key={j} onClick={() => setIsOpen(false)}>
                        <CMSLink 
                          {...sub.link} 
                          className="py-2 text-lg font-bold text-gray-700 block" 
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )
            }

            return (
              <div 
                key={i} 
                onClick={() => setIsOpen(false)} 
                className="w-full border-b border-gray-100"
              >
                <CMSLink
                  {...item.link}
                  label={currentLabel}
                  
                  className="py-3 text-2xl font-extrabold text-center block w-full hover:text-[#E6B31E]"
                />
              </div>
            )
          })}
          <div className="absolute bottom-0 right-0 p-4 text-sm text-gray-500">
            Olin Hall, Vanderbilt University
          </div>
        </div>
      </div>
    </div>
  )
}
