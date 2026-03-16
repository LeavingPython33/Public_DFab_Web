import React from 'react'

import type { CallToActionBlock as CTABlockProps } from '@/payload-types'

import RichText from '@/components/RichText'
import { CMSLink } from '@/components/Link'
import { cn } from '@/utilities/ui'

export const CallToActionBlock: React.FC<CTABlockProps> = ({ links, richText, color }) => {

  const colorClasses = {
    red: 'bg-[#fc6167]',
    blue: 'bg-[#48639a]',
    orange: 'bg-[#ff7f00',
    green: 'bg-[#3ea37f]',
  }

  return (
    <div className="container p-0">
      <div className={cn(
        `col-span-4 bg-card rounded border-border border p-4 flex flex-col gap-8 md:flex-row md:justify-between md:items-center`,
        colorClasses[color as keyof typeof colorClasses]
      )}>
        <div className="max-w-[48rem] flex items-center">
          {richText && <RichText className="mb-0 p-0" data={richText} enableGutter={false}/>}
        </div>
        <div className="flex flex-col gap-8">
          {(links || []).map(({ link }, i) => {
            return <CMSLink key={i} size="lg" {...link} />
          })}
        </div>
      </div>
    </div>
  )
}
