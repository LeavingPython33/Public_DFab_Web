'use client'

import { useLayoutEffect, useState, useEffect, useTransition } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { cn } from '@/utilities/ui'

export const PageTransition = ({ children }: { children: React.ReactNode }) => {
  const pathname = usePathname()
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  
  // "displayChildren" locks the old content in place
  const [displayChildren, setDisplayChildren] = useState(children)
  const [isExiting, setIsExiting] = useState(false)
  const [isMounted, setIsMounted] = useState(false)

  // Use useLayoutEffect to snap opacity to 0 BEFORE the browser paints the new page
  useLayoutEffect(() => {
    if (pathname !== (displayChildren as any)?.props?.childProp?.segment) {
        setIsExiting(false)
        setDisplayChildren(children)
    }
  }, [pathname, children])

  useEffect(() => {
    setIsMounted(true)
    
    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as Element
      const anchor = target.closest('a')

      if (
        anchor && 
        anchor.href && 
        anchor.host === window.location.host &&
        anchor.getAttribute('target') !== '_blank' &&
        !anchor.href.includes('#') &&
        anchor.href !== window.location.href
      ) {
        e.preventDefault()
        const targetUrl = anchor.href

        // Start fade out on OLD content
        setIsExiting(true)

        // Delay the router until the fade is done
        setTimeout(() => {
          startTransition(() => {
            router.push(targetUrl)
          })
        }, 400)
      }
    }

    document.addEventListener('click', handleAnchorClick, { capture: true })
    return () => document.removeEventListener('click', handleAnchorClick, { capture: true })
  }, [router, pathname, children])

  return (
    <main
      className={cn(
        'page-fade flex-1 transition-opacity duration-400 ease-in-out',
        (isExiting || isPending || !isMounted) ? 'opacity-0' : 'opacity-100'
      )}
    >
      {displayChildren}
    </main>
  )
}