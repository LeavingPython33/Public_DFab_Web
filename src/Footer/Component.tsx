import { getCachedGlobal } from '@/utilities/getGlobals'
import Link from 'next/link'
import React from 'react'

import type { Footer } from '@/payload-types'

import { ThemeSelector } from '@/providers/Theme/ThemeSelector'
import { CMSLink } from '@/components/Link'
import { Logo } from '@/components/Logo/Logo'
import { FooterNav } from './Nav'

export async function Footer() {
  const footerData = (await getCachedGlobal('footer', 1)()) as Footer

  const navItems = footerData?.navItems || []

  return (
    <footer className="mt-auto z-0 font-extrabold text-white items-center">
      <div className="relative z-[-1]"> 
        <img src="/personal_media/Footer-Wave.svg" alt="Footer Wave" className="w-full h-16 md:h-24 block object-fill " />
        <div className="absolute -bottom-2 w-full p-2 bg-[#11110f]">
        </div>
      </div>
      <div className='bg-[#11110f]'>
        <div className="container bg-[#11110f] p-8 gap-8 flex flex-col justify-center">
          <Link href="/" className='relative flex items-center justify-center gap-4 flex-shrink-0'>
            <Logo loading="eager" priority="high" className="absolute w-32 -top-24 rounded-lg bg-[#263ea0] shadow-[0_0_0_6px_#263ea0]" />
          </Link>
          <FooterNav navItems={navItems} />
        </div>
      </div>
    </footer>
  )
}
