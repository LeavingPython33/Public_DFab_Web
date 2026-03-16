'use client'
import React, { useState } from 'react'
import { cn } from '@/utilities/ui'
import RichText from '@/components/RichText'
import { ChevronDown } from 'lucide-react'
import Image from 'next/image'

export const AccordionItem = ({ title, content, media, style }: { title: string; content: any; media?: any; style?: string }) => {
  const [isOpen, setIsOpen] = useState(false)
  const styleClasses = {
    default: 'bg-white border-2 border-[#283f9c] hover:border-[#E6B31E] transition-colors duration-250 ease-in-out',
    box: 'bg-background border-2 border-[#283f9c] hover:border-[#E6B31E] transition-colors duration-200 ease-in-out',
  }

  const roundedClasses = {
    default: 'rounded-3xl',
    box: 'rounded-xl',
  }

  return (
    <div 
      className={cn(
        " w-full relative mb-10 group bg-[#5468a8]",
        roundedClasses[style as keyof typeof roundedClasses],
        "transition-all duration-300 ease-in-out",
        isOpen ? "shadow-2xl" : "shadow-lg hover:shadow-xl"
      )}
    >
      <div className={cn("relative z-10 overflow-hidden shadow-md",
        styleClasses[style as keyof typeof styleClasses],
        roundedClasses[style as keyof typeof roundedClasses]
      )}>
        {media && typeof media === 'object' && media.url && (
          <div 
            className="relative w-full shrink-0 cursor-pointer" 
            onClick={() => setIsOpen(!isOpen)}
          >
            <Image
              src={media.url}
              alt={media.alt || title}
              width={1200}
              height={800}
              className="w-full h-auto max-h-[600px] object-cover"
            />
          </div>
        )}
        
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-full flex justify-between items-center px-8 p-6 text-left"
        >
          <span className="text-3xl font-semibold group-hover:text-primary transition-colors tracking-tight">
            {title}
          </span>
          <div className={cn(
            "p-2 rounded-full group-hover:bg-primary/10 transition-colors",
            isOpen && "bg-primary/10"
          )}>
            <ChevronDown className={cn(
              "w-5 h-5 text-zinc-500 transition-transform duration-300", 
              { "rotate-180 text-primary": isOpen }
            )} />
          </div>
        </button>
      </div>

      <div className={cn(
        "grid transition-all duration-500 ease-in-out bg-transparent relative z-0 -mt-8", 
        roundedClasses[style as keyof typeof roundedClasses],
        {
          "grid-rows-[1fr] opacity-100 translate-y-0": isOpen,
          "grid-rows-[0fr] opacity-0 -translate-y-4": !isOpen 
        }
      )}>
        <div className="overflow-hidden">
          <div className="px-8 pb-8 pt-12 flex flex-col text-white">
            <div className="flex-1">
              <RichText data={content} enableGutter={false} className="prose-strong:text-secondary prose-li marker:text-secondary" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}