import { cn } from '@/utilities/ui'
import React from 'react'
import RichText from '@/components/RichText'

import type { ContentBlock as ContentBlockProps } from '@/payload-types'

import { CMSLink } from '../../components/Link'

export const ContentBlock: React.FC<ContentBlockProps> = (props) => {
  const { columns } = props

  const colsSpanClasses = {
    full: '12',
    half: '6',
    oneThird: '4',
    twoThirds: '8',
  }

  const isSingleColumn = columns?.length === 1 && columns[0]?.size !== 'full';

  return (
    <div className="container my-12">
      <div className={cn(
          'grid gap-y-8 gap-x-16 place-content-center',
          isSingleColumn
            ? 'grid-cols-4 mx-4 lg:mx-32'
            : 'grid-cols-4 lg:grid-cols-12'
        )}>
        {columns &&
          columns.length > 0 &&
          columns.map((col, index) => {
            const { enableLink, link, richText, size } = col
            return (
              <div
                className={cn(`col-span-4 lg:col-span-${colsSpanClasses[size!]}`, {
                  'md:col-span-2': size !== 'full',
                })}
                key={index}
              >
                {richText && <RichText className={`max-w-screen-lg ${col.textBalance ? 'text-balance' : ''}`} data={richText} enableGutter={false} />}

                {enableLink && <CMSLink {...link} />}
              </div>
            )
          })}
      </div>
    </div>
  )
}
