import React from 'react'
import type { AccordionBlock as AccordionBlockProps } from '@/payload-types'
import { AccordionItem } from '@/components/AccordionItem'
import { cn } from '@/utilities/ui'

export const AccordionBlock: React.FC<AccordionBlockProps & { id?: string }> = (props) => {
  const { id, layout, items } = props

  if (!items || items.length === 0) return null

  const colsSpanClasses = {
    full: 'lg:col-span-12',
    half: 'lg:col-span-6',
    oneThird: 'lg:col-span-4',
    twoThirds: 'lg:col-span-8',
  }

  const layoutClasses = {
    default: 'grid grid-cols-4 lg:grid-cols-12 gap-y-4 gap-x-4 lg:gap-y-8 lg:gap-x-8',
    archive: 'flex flex-col gap-4',
  }

  return (
    <div className={cn('')} id={`block-${id}`}>
      <div className={cn(layoutClasses[layout as keyof typeof layoutClasses])}>
        {items.map((item, index) => {
          // Extract size from the individual item
          const { size = 'full' } = item 
          
          return (
            <div
              key={item.id || index}
              className={cn(
                'col-span-4 flex items-start',
                colsSpanClasses[size as keyof typeof colsSpanClasses],
                {
                  'md:col-span-2': size !== 'full',
                },
              )}
            >
              <AccordionItem 
                title={item.title}
                style={item.style ?? 'default'}
                media={item.media}
                content={item.content ?? null} 
              />
            </div>
          )
        })}
      </div>
    </div>
  )
} // Only one closing brace needed here