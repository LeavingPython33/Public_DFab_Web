import clsx from 'clsx'
import React from 'react'

interface Props {
  className?: string
  loading?: 'lazy' | 'eager'
  priority?: 'auto' | 'high' | 'low'
}

export const Logo = (props: Props) => {
  const { loading: loadingFromProps, priority: priorityFromProps, className } = props

  const loading = loadingFromProps || 'lazy'
  const priority = priorityFromProps || 'low'

  return (
    /* eslint-disable @next/next/no-img-element */
    <img
      alt="Payload Logo"
      width={52}
      height={36}
      loading={loading}
      fetchPriority={priority}
      decoding="async"
      className={clsx('h-auto', className)}
      src="/personal_media/Digital-Fabrication-V-C5KLCzdI.png"
    />
  )
}
