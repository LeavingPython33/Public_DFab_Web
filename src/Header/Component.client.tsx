'use client'
import { useHeaderTheme } from '@/providers/HeaderTheme'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React, { useEffect, useState } from 'react'

import type { Header } from '@/payload-types'

import { Logo } from '@/components/Logo/Logo'
import { Popup } from '@/components/Popup'
import { HeaderNav } from './Nav'

interface HeaderClientProps {
  data: Header
}

export const HeaderClient: React.FC<HeaderClientProps> = ({ data }) => {
  /* Storing the value in a useState to avoid hydration errors */
  const [theme, setTheme] = useState<string | null>(null)
  const { headerTheme, setHeaderTheme } = useHeaderTheme()
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    setHeaderTheme(null)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname])

  useEffect(() => {
    if (headerTheme && headerTheme !== theme) setTheme(headerTheme)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [headerTheme])

  return (
    <header className="w-full relative top-0 left-0 z-20 font-extrabold sticky bg-gradient-to-l" {...(theme ? { 'data-theme': theme } : {})}>
      <div className="container relative flex mx-auto px-3 justify-end xl:justify-between items-center py-3 w-full">
        <Link href="/" className='flex items-center gap-4 bg-[#263ea0] bg-opacity-95 rounded-xl shadow-md md:p-2 hidden xl:flex'>
          <Logo loading="eager" priority="high" className="w-24" />
          <h1 className="text-xl transition-colors text-white hover:text-[#E6B31E]">Digital Fabrication <br></br>@ Vanderbilt University</h1>
        </Link>
        <div className="flex items-center flex-row bg-white rounded-3xl p-4 pr-48 shadow-md">
            <HeaderNav data={data} />
        </div> 
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="absolute right-0 text-white text-xl font-black bg-[#263ea0] rounded-3xl shadow-3xl ring-4 ring-white h-16 px-4 z-50 
            shadow-[-15px_0_30px_-5px_rgba(0,0,0,0.3)]
            bg-[linear-gradient(to_top,#d2ae36_50%,#263ea0_50%)] 
            bg-[length:100%_200%] bg-[position:0_0]
            /* Animation */
            transition-[background-position] duration-500 ease-in-out
            hover:bg-[position:0_100%]"
          >
          Cloud Printing
        </button>
        <Popup showPopup={isOpen} closePopup={() => setIsOpen(false)}>
          <h2 className="text-2xl font-black mb-4">Usage Requirements & Restrictions</h2>
          <p className='font-light'>
            <strong className='font-bold'>Network Connection:</strong> You must be actively connected to the VUNet WiFi network to access and send documents to the printers. This service is not available via guest networks or external cellular data.
            <br></br>
            <strong className='font-bold'>Content Policy:</strong> The printing of materials that are deemed inappropriate, offensive, or graphic is strictly prohibited.
            <br></br>
            <strong className='font-bold'>Safety & Security:</strong> You are prohibited from printing blueprints, 3D models, or instructional materials related to weapons or any items that compromise campus safety.
            <br></br>
            <strong className='font-bold'>Compliance:</strong> All print jobs are logged. Any violation of these policies—including the attempted printing of restricted content—will result in an immediate penalty, which may include fines or a report to administration.
          </p>
        </Popup>
      </div>
    </header>
  )
}
