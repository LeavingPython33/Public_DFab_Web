import { Button, type ButtonProps } from '@/components/ui/button'
import { cn } from '@/utilities/ui'
import Link from 'next/link'
import React from 'react'

import type { Media, Page, Post } from '@/payload-types'

type CMSLinkType = {
  appearance?: 'inline' | ButtonProps['variant']
  children?: React.ReactNode
  className?: string
  label?: string | null
  newTab?: boolean | null
  reference?: {
    relationTo: 'pages' | 'posts' | 'media'
    value: Page | Post | string | number | Media
  } | null
  size?: ButtonProps['size'] | null
  type?: 'custom' | 'reference' | null
  url?: string | null
}

export const CMSLink: React.FC<CMSLinkType> = (props) => {
  const {
    type,
    appearance = 'inline',
    children,
    className,
    label,
    newTab,
    reference,
    size: sizeFromProps,
    url,
  } = props

  const href =
    type === 'reference' && typeof reference?.value === 'object'
      ? reference.relationTo === 'media'
        ? (reference.value as Media).url // Media uses .url
        : `${reference?.relationTo !== 'pages' ? `/${reference?.relationTo}` : ''}/${
            (reference.value as Page | Post).slug // Pages/Posts use .slug
          }`
      : url

  if (!href) return null

  const isMedia = type === 'reference' && reference?.relationTo === 'media'
  const shouldOpenInNewTab = newTab || isMedia
  const newTabProps = shouldOpenInNewTab ? { rel: 'noopener noreferrer', target: '_blank' } : {}

  const size = appearance === 'link' ? 'clear' : sizeFromProps

  /* Ensure we don't break any styles set by richText */
  if (appearance === 'inline') {
    return (
      <Link className={cn(className)} href={href || url || ''} {...newTabProps}>
        {label && label}
        {children && children}
      </Link>
    )
  }

  return (
    <Button asChild className={className} size={size} variant={appearance}>
      <Link className={cn(className)} href={href || url || ''} {...newTabProps}>
        {label && label}
        {children && children}
      </Link>
    </Button>
  )
}
