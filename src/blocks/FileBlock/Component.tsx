import type { FileBlock as FileBlockProps, Media } from '@/payload-types'
import React from 'react'
import { DownloadCloud, ExternalLink } from 'lucide-react'
import { cn } from '@/utilities/ui'

export const FileBlock: React.FC<FileBlockProps & { id?: string; blockType?: string }> = (props) => {
  const { id, files } = props

  // Guard against null files array
  if (!files || !Array.isArray(files) || files.length === 0) return null

  const colsSpanClasses = {
    full: 'lg:col-span-12',
    half: 'lg:col-span-6',
    oneThird: 'lg:col-span-4',
  }

  return (
    <div className="w-full my-8" id={`block-${id}`}>
      <div className="grid grid-cols-4 lg:grid-cols-12 gap-y-4 gap-x-4 lg:gap-y-6 lg:gap-x-6">
        {files.map((item, index) => {
          if (!item || !item.file || typeof item.file !== 'object') {
            return null
          }

          const fileData = item.file as Media
          
          if (!fileData.url) return null

          const { size = 'full', action = 'download' } = item
          const fileName = item.label || fileData.filename || 'File'
          const isDownload = action === 'download'

          return (
            <div
              key={`file-item-${id || 'new'}-${item.id || index}`}
              className={cn(
                'col-span-4 not-prose items-stretch flex',
                colsSpanClasses[size as keyof typeof colsSpanClasses] || colsSpanClasses.full,
                {
                  'md:col-span-2': size !== 'full',
                },
              )}
            >
              <a
                href={fileData.url}
                target="_blank"
                rel="noopener noreferrer"
                download={isDownload ? true : undefined}
                className="group/file flex w-full items-center gap-4 no-underline p-4 rounded-xl border border-white/10 bg-white/10 transition-all hover:bg-secondary/20"
              >
                {/* Icon Box */}
                <div className="flex-shrink-0 p-3 rounded-lg transition-colors duration-300">
                  {isDownload ? (
                    <DownloadCloud className="w-5 h-5 text-white transition-colors duration-300 group-hover/file:text-secondary" />
                  ) : (
                    <ExternalLink className="w-5 h-5 text-white transition-colors duration-300 group-hover/file:text-secondary" />
                  )}
                </div>

                {/* Text Content */}
                <div className="flex flex-col overflow-hidden">
                  <span className="font-medium text-white transition-colors duration-300 group-hover/file:text-secondary truncate">
                    {fileName}
                  </span>
                  
                  {/* Meta Info: Hidden on tiny screens, shown otherwise */}
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] uppercase tracking-widest text-secondary font-bold">
                      {action}
                    </span>
                    {fileData.filesize && (
                      <span className="text-xs text-white/50 whitespace-nowrap">
                        • {(fileData.filesize / (1024 * 1024)).toFixed(2)} MB
                      </span>
                    )}
                  </div>
                </div>
              </a>
            </div>
          )
        })}
      </div>
    </div>
  )
}