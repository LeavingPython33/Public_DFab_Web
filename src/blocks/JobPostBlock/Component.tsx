'use client'
import React from 'react'
import type { JobPostBlock as JobPostBlockProps } from '@/payload-types'
import { JobCard } from '@/components/JobCard'
import { cn } from '@/utilities/ui'
import Image from 'next/image'
import { Quote } from 'lucide-react' // Optional: for a nice quote icon

export const JobPostBlock: React.FC<JobPostBlockProps & { id?: string }> = (props) => {
  // Added 'endorsementText' and 'professorName' to the props
  const { id, companyName, companyLogo, jobListings, companyColor = '#283f9c', endorsementText, professorName = "Professor's Note" } = props

  const colsSpanClasses = {
    full: 'lg:col-span-12',
    half: 'lg:col-span-6',
    oneThird: 'lg:col-span-4',
  }

  return (
    <div className={cn('container my-16 p-8 rounded-xl shadow-[0_0_8px_2px_rgba(0,0,0,0.3)] overflow-hidden')} id={`block-${id}`} style={{ backgroundColor: `${companyColor}15` }}>
      
      {/* Header & Endorsement Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16 items-center">
        
        {/* Company Branding */}
        <div className="lg:col-span-3 flex flex-col items-center lg:items-start">
          <div className="relative w-full h-auto max-w-md aspect-square rounded-3xl overflow-hidden shadow-lg"
              style={{ borderColor: companyColor }}>
            
            {companyLogo && typeof companyLogo === 'object' && companyLogo.url && (
              <div className="absolute inset-0 z-0">
                <Image 
                  src={companyLogo.url} 
                  alt={companyName} 
                  fill 
                  className="object-cover"
                  priority
                />
              </div>
            )}
            <h2 className="relative z-10 text-3xl font-bold text-white tracking-tight bg-black/70 text-center my-2 mx-4 px-6 py-2 rounded-3xl backdrop-blur-sm shadow-lg">
              {companyName}
            </h2>
          </div>
        </div>
        {/* Spacer*/}
        <div className="lg:col-span-1"></div>
        {/* Professor Endorsement Text Box */}
        <div className="lg:col-span-8 w-full min-w-0 flex flex-col">
          {endorsementText ? (
            <div className="relative p-8 md:p-10 bg-white backdrop-blur-sm rounded-3xl border-l-8 shadow-md h-fit w-full"
                 style={{ borderLeftColor: companyColor }}>
              <Quote className="absolute top-4 right-4 w-8 h-8 opacity-10" style={{ color: companyColor }} />
              <h3 className="text-xl font-extrabold uppercase tracking-widest mb-4 text-black">
                {professorName}
              </h3>
              <div className="prose prose-slate max-w-none italic text-lg md:text-xl leading-relaxed text-slate-700 break-words whitespace-normal">
                "{endorsementText}"
              </div>
            </div>
          ) : (
            <div className="h-full flex items-center">
              <p className="text-xl text-slate-600 font-medium italic">
                Leading the industry in innovation and technical excellence.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Grid of Job Cards (Only shows if listings exist) */}
      {jobListings && jobListings.length > 0 && (
        <div className="grid grid-cols-4 lg:grid-cols-12 gap-8">
          {jobListings.map((job, index) => {
            const { cardSize = 'full' } = job
            return (
              <div
                key={job.id || index}
                className={cn(
                  'col-span-4',
                  colsSpanClasses[cardSize as keyof typeof colsSpanClasses],
                  { 'md:col-span-2': cardSize !== 'full' }
                )}
              >
                <JobCard {...job} companyColor={companyColor} />
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}