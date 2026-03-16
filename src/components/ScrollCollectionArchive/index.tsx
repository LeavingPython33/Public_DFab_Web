'use client'
import { cn } from '@/utilities/ui'
import React from 'react'
import { useRef } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

import { Card, CardPostData } from '@/components/Card'

export type Props = {
    posts: CardPostData[]
}

export const ScrollCollectionArchive: React.FC<Props> = (props) => {
    const { posts } = props
    const scrollRef = useRef<HTMLDivElement>(null)

    const scroll = (direction: 'left' | 'right') => {
        if (scrollRef.current) {
            // Grab the actual card container (the div with the flex gap)
            const contentContainer = scrollRef.current.querySelector('.flex.gap-4')
            const firstCard = contentContainer?.firstElementChild as HTMLElement

            if (firstCard) {
                // Calculate card width + gap
                const cardWidth = firstCard.offsetWidth
                const gap = 16 
                const scrollStep = cardWidth + gap

                // Perform the scroll
                scrollRef.current.scrollBy({
                    left: direction === 'left' ? -scrollStep : scrollStep,
                    behavior: 'smooth',
                })
            }
        }
    }

    return (
        <div className="relative w-full overflow-hidden">

            {/*Scrollable Container (with ref) */}
            <div
                ref={scrollRef}
                className="flex overflow-x-auto px-8 md:px-20 pb-8 snap-x snap-mandatory no-scrollbar [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
            >
                <div className="flex gap-4 lg:gap-6 pt-2">
                    {posts?.map((result, index) => (
                        <div
                            key={index}
                            className={cn(
                                "flex-shrink-0",
                                "w-[80vw] md:w-[calc((100vw-20vw)/2)] lg:w-[calc((100vw-20vw)/3)]"
                            )}
                        >
                            <Card doc={result} relationTo="posts" showCategories />
                        </div>
                    ))}
                </div>
            </div>
            <div className=" z-10 px-8 md:px-20 flex w-full -translate-y-1/2 justify-start gap-4 px-4 pointer-events-none">
                <button
                    onClick={() => scroll('left')}
                    className="pointer-events-auto flex h-12 w-12 items-center justify-center rounded-full bg-white/90 shadow-lg transition-all hover:scale-110 active:scale-95"
                    aria-label="Scroll Left"
                >
                    <ChevronLeft className="h-6 w-6 text-black" />
                </button>
                <button
                    onClick={() => scroll('right')}
                    className="pointer-events-auto flex h-12 w-12 items-center justify-center rounded-full bg-white/90 shadow-lg transition-all hover:scale-110 hover:bg active:scale-95"
                    aria-label="Scroll Right"
                >
                    <ChevronRight className="h-6 w-6 text-black" />
                </button>
            </div>
        </div>
    )
}