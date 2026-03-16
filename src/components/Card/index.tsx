'use client'
import { cn } from '@/utilities/ui'
import useClickableCard from '@/utilities/useClickableCard'
import Link from 'next/link'
import React, { Fragment } from 'react'

import type { Post } from '@/payload-types'

import { Media } from '@/components/Media'

export type CardPostData = Pick<Post, 'slug' | 'categories' | 'meta' | 'title' | 'publishedAt' | 'linkable'>

export const Card: React.FC<{
  alignItems?: 'center'
  className?: string
  doc?: CardPostData
  relationTo?: 'posts'
  showCategories?: boolean
  title?: string
}> = (props) => {
  const { card, link } = useClickableCard({})
  const { className, doc, relationTo, showCategories, title: titleFromProps } = props

  const { slug, categories, meta, title, publishedAt, linkable } = doc || {}
  const { description, image: metaImage } = meta || {}

  const hasCategories = categories && Array.isArray(categories) && categories.length > 0
  const titleToUse = titleFromProps || title
  const sanitizedDescription = description?.replace(/\s/g, ' ') // replace non-breaking space with white space
  const href = `/${relationTo}/${slug}`
  const displayDate = publishedAt ? new Date(publishedAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }) : ''
  const isLinkable = linkable

  return (
    <article
      className={cn(
        'relative group w-full shadow-[0_0_8px_2px_rgba(0,0,0,0.3)] inline-flex flex-col rounded-xl bg-card bg-opacity-0 bg-white hover:-translate-y-2 transition-transform duration-300 ease-in-out',
        isLinkable && 'hover:cursor-pointer',
        className,
      )}
      ref={isLinkable ? card.ref : null}
    >
      <div className="relative z-10 w-full rounded-xl border-x-8 border-y-8 border-white overflow-hidden">
        {!metaImage && <div className="">No image</div>}
        {metaImage && typeof metaImage !== 'string' && <Media resource={metaImage} size="33vw" />}
        <div className="absolute container h-5 z-20 -mb-5 bottom-0 bg-white"></div>
        <div className="absolute -bottom-6 -right-24 transition-all delay-50 duration-200 ease-in-out group-hover:bottom-0 group-hover:-right-4">
          <img
            src="/media/DigitalSticker-Cowboy-Squirrel.png"
            alt="Digital Sticker"
            className="w-24 h-24 "
            >
          </img>
        </div>
      </div>

      <div className="relative z-0 -mt-5 pt-8 p-7 flex flex-col bg-white rounded-xl overflow-hidden">
        {showCategories && hasCategories && (
          <div className="uppercase text-sm mb-4">
            {showCategories && hasCategories && (
              <div>
                {categories?.map((category, index) => {
                  if (typeof category === 'object') {
                    const { title: titleFromCategory } = category

                    const categoryTitle = titleFromCategory || 'Untitled category'

                    const isLast = index === categories.length - 1

                    return (
                      <Fragment key={index}>
                        {categoryTitle}
                        {!isLast && <Fragment>, &nbsp;</Fragment>}
                      </Fragment>
                    )
                  }

                  return null
                })}
              </div>
            )}
          </div>
        )}
        {titleToUse && (
          <div className="prose text-[#2f314b] font-bold">
            <h2>
              {isLinkable ? (
                <Link className="not-prose" href={href} ref={link.ref}>
                  {titleToUse}
                </Link>
              ) : (
                <span className="not-prose">{titleToUse}</span>
              )}
            </h2>
          </div>
        )}
        {displayDate && <div className="mt-1 text-sm text-[#283f94] font-bold">{displayDate}</div>}

        {description && <div className="mt-2 text-[#665952] text-opacity-90">{description && <p>{sanitizedDescription}</p>}</div>}
        
        <div className='absolute bottom-0 right-0 pointer-events-none'>
          <svg
            width="60"
            height="60"
            viewBox="0 0 24 24"
            className="transition-opacity block "
          >
            <defs className='opacity-0 group-hover:opacity-0'>
              {/* x1, y1, x2, y2 define the direction. 
                  0,0 to 1,1 is a diagonal gradient from top-left to bottom-right 
              */}
              <linearGradient className='opacity-0 group-hover:opacity-0' id="grad-idle" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#263EA0" /> {/* Blue-500 */}
                <stop offset="100%" stopColor="#1485F5" /> {/* Purple-500 */}
              </linearGradient>
            </defs>

            <defs className='opacity-0 group-hover:opacity-100'>
              {/* x1, y1, x2, y2 define the direction. 
                  0,0 to 1,1 is a diagonal gradient from top-left to bottom-right 
              */}
              <linearGradient id="grad-hover" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#E6B31E" /> {/* Blue-500 */}
                <stop offset="100%" stopColor="#FCCF53" /> {/* Purple-500 */}
              </linearGradient>
            </defs>

            <path 
              d="M24 24L4 24L24 4Z" 
              className="fill-[url(#grad-idle)] group-hover:fill-[url(#grad-hover)] transition-colors duration-300"
            />

            {isLinkable && (
              /* White play icon */
              <path 
                d="M18.5 21.5 
                L21 19 
                q0.5 -0.5 0 -1 
                L18.5 15.5 
                q-0.5 -0.5 -0.5 0 
                L18 21 
                q0 0.5 0.5 0.5 
                Z"
                fill="white" 
              />
            )}
          </svg>
        </div>
      
      </div>
    </article>
  )
}
