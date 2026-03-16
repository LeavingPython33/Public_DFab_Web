import type { Post, ArchiveBlock as ArchiveBlockProps } from '@/payload-types'

import configPromise from '@payload-config'
import { getPayload } from 'payload'
import React from 'react'
import RichText from '@/components/RichText'

import { CollectionArchive } from '@/components/CollectionArchive'
import { RenderBlocks } from '../RenderBlocks'
import { ScrollCollectionArchive } from '@/components/ScrollCollectionArchive'
import { cn } from '@/utilities/ui'

export const ArchiveBlock: React.FC<
  ArchiveBlockProps & {
    id?: string
  }
> = async (props) => {
  const { id, layout, categories, introContent, limit: limitFromProps, populateBy, selectedDocs } = props

  const limit = limitFromProps || 3

  let posts: Post[] = []

  if (populateBy === 'collection') {
    const payload = await getPayload({ config: configPromise })

    const flattenedCategories = categories?.map((category) => {
      if (typeof category === 'object') return category.id
      else return category
    })

    const fetchedPosts = await payload.find({
      collection: 'posts',
      depth: 1,
      limit,
      ...(flattenedCategories && flattenedCategories.length > 0
        ? {
            where: {
              categories: {
                in: flattenedCategories,
              },
            },
          }
        : {}),
    })

    posts = fetchedPosts.docs
  } else if (populateBy === 'selection') {
    if (selectedDocs?.length) {
      const filteredSelectedPosts = selectedDocs.map((post) => {
        if (typeof post.value === 'object') return post.value
      }) as Post[]

      posts = filteredSelectedPosts
    }
  }

  const layoutClasses1 = {
    default: 'flex flex-col items-center justify-center w-full',
    sidebyside: 'grid grid-cols-4 lg:grid-cols-12 items-start py-4 w-full gap-4 lg:gap-8',
  }

  const layoutClasses2 = {
    default: 'w-full max-w-full px-4 md:px-20',
    sidebyside: 'col-span-4 lg:col-span-7 bg-white rounded-xl shadow-lg px-4 py-8',
  }

  return (
    <div className={`my-8 ${layoutClasses1[layout] || ''}`} id={`block-${id}`}>
      {populateBy === 'manual' ? (
        <div className='col-span-4 lg:col-span-5 w-full'>
          <h2 className="text-4xl font-bold mb-2 text-center mt-8 lg:mt-0">Machine/Tool</h2>
          <RenderBlocks blocks={props.manualEntries || []} />
        </div>
      ) : (
        <div className='bg-[#11110f] py-16 flex flex-col w-full'>
          <h2 className="text-4xl text-white font-bold m-8 mx-8 md:mx-20">Posts</h2>
          <ScrollCollectionArchive posts={posts} />
        </div>
      )}
      {introContent && (
        <div className= {` ${layoutClasses2[layout] || ''}`}>
          <RichText className={cn(
          "max-w-none w-full",
          "overflow-hidden", 
          "marker:text-secondary"
          )}
          data={introContent} />
        </div>
      )}

    </div>
  )
}
