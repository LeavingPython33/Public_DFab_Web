'use client'

import React, { useState, useRef, useEffect } from 'react'

interface TabSwitcherProps {
  labels: string[]
  subNavLabels: string[][] 
  children: React.ReactNode
}

export const TabSwitcher: React.FC<TabSwitcherProps> = ({ 
  labels, 
  subNavLabels, 
  children 
}) => {
  const [activeIndex, setActiveIndex] = useState(0)
  const [showBubble, setShowBubble] = useState(false)
  
  const containerRef = useRef<HTMLDivElement>(null)
  const sectionRefs = useRef<(HTMLDivElement | null)[][]>([])

  useEffect(() => {
    const handleScroll = () => {
      if (containerRef.current) {
        const { top } = containerRef.current.getBoundingClientRect()
        setShowBubble(top < -200)
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToPageTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const setRef = (tabIdx: number, blockIdx: number, el: HTMLDivElement | null) => {
    if (!sectionRefs.current[tabIdx]) sectionRefs.current[tabIdx] = []
    sectionRefs.current[tabIdx][blockIdx] = el
  }

  const scrollToBlock = (tabIdx: number, blockIdx: number) => {
    const target = sectionRefs.current[tabIdx]?.[blockIdx]
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const childrenArray = React.Children.toArray(children)

  return (
    <div ref={containerRef} className="w-full relative">
      {/* Main Tabs */}
      <div className="flex flex-col md:flex-row md:border-b gap-4 md:gap-0 justify-start mb-4 z-30 w-full">
        {labels.map((label, i) => (
          <button
            key={i}
            onClick={() => setActiveIndex(i)}
            className={`w-full md:w-fit pb-2 px-4 transition-all ${
              activeIndex === i ? 'border-b-2 border-black font-bold' : 'border-b-2 opacity-50'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Dynamic Sub-navigation */}
      <div className="flex flex-wrap gap-2 mb-6 backdrop-blur-sm py-2 z-20">
        {/* Use the subNavLabels array from props based on the active tab index */}
        {subNavLabels[activeIndex]?.map((navLabel, blockIdx) => (
          <button
            key={blockIdx}
            onClick={() => scrollToBlock(activeIndex, blockIdx)}
            className="px-3 py-1 text-sm border border-gray-300 rounded-full hover:bg-black hover:text-white transition-colors"
          >
            {navLabel}
          </button>
        ))}
      </div>

      {/* Content Rendering */}
      <div className="space-y-4">
        {childrenArray.map((tabContent, tabIdx) => (
          <div key={tabIdx} className={activeIndex === tabIdx ? 'block' : 'hidden'}>
            {React.Children.map((tabContent as any)?.props?.children, (sectionWrapper, blockIdx) => (
              <div
                ref={(el) => setRef(tabIdx, blockIdx, el)}
                className="scroll-mt-32 mb-12"
              >
                {sectionWrapper}
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* "Back to Top" Button */}
      <button
        onClick={scrollToPageTop}
        className={`fixed bottom-8 right-8 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-black text-white shadow-lg transition-all duration-500 transform ${
          showBubble ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-20 opacity-0 scale-50 pointer-events-none'
        }`}
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 15.75l7.5-7.5 7.5 7.5" />
        </svg>
      </button>
    </div>
  )
}