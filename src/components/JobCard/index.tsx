'use client'
import React from 'react'
import { cn } from '@/utilities/ui'
import RichText from '@/components/RichText'
import { MapPin, Briefcase, ExternalLink } from 'lucide-react'

interface JobCardProps {
  jobTitle: string
  location?: string | null
  employmentType?: 'fullTime' | 'partTime' | 'contract' | null
  description?: any
  applyLink?: string | null
  companyColor?: string
}

export const JobCard = ({
  jobTitle,
  location,
  employmentType,
  description,
  applyLink,
  companyColor = '#283f9c',
}: JobCardProps) => {
  const typeLabels = {
    fullTime: 'Full-time',
    partTime: 'Part-time',
    contract: 'Contract',
  }

  return (
    <a
      href={applyLink || '#'}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative flex flex-col h-full transition-transform duration-300 hover:-translate-y-2"
    >
      {/* Background Accent Layer */}
      <div className="absolute inset-0 rounded-3xl translate-y-2 group-hover:translate-y-4 transition-transform duration-300"
      style={{ backgroundColor: companyColor, opacity: 0.2 }} />
      
      {/* Main Card Content */}
      <div className="relative z-10 flex flex-col h-full p-8 bg-white border-2 rounded-3xl group-hover:!border-[#cfa019] transition-colors duration-300"
      style={{ borderColor: companyColor }}>
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-2xl font-bold text-black transition-colors leading-tight">
            {jobTitle}
          </h3>
          <ExternalLink className="w-5 h-5 text-zinc-400 group-hover:text-[#E6B31E] transition-colors shrink-0 mt-1" />
        </div>

        <div className="flex flex-wrap gap-4 text-zinc-500 font-medium mb-6">
          {location && (
            <div className="flex items-center gap-1.5 text-sm">
              <MapPin className="w-4 h-4" />
              {location}
            </div>
          )}
          {employmentType && (
            <div className="flex items-center gap-1.5 text-sm">
              <Briefcase className="w-4 h-4" />
              {typeLabels[employmentType]}
            </div>
          )}
        </div>

        {description && (
          <div className="mb-8 flex-1">
            <RichText
              data={description}
              enableGutter={false}
              className="prose-sm line-clamp-4 prose-p:text-zinc-600" 
            />
          </div>
        )}

        <div className="mt-auto">
          <span className="inline-block w-full py-3 px-6 text-white text-center font-bold rounded-xl group-hover:!bg-[#E6B31E] transition-all duration-300"
          style={{ backgroundColor: companyColor }}>
            Apply Now
          </span>
        </div>
      </div>
    </a>
  )
}