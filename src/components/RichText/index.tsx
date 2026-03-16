import { MediaBlock } from '@/blocks/MediaBlock/Component'
import {
  DefaultNodeTypes,
  SerializedBlockNode,
  SerializedLinkNode,
  type DefaultTypedEditorState,
} from '@payloadcms/richtext-lexical'
import {
  JSXConvertersFunction,
  LinkJSXConverter,
  
  RichText as ConvertRichText,
} from '@payloadcms/richtext-lexical/react'

import { CodeBlock, CodeBlockProps } from '@/blocks/Code/Component'

import type {
  AccordionBlock as AccordionBlockProps,
  BannerBlock as BannerBlockProps,
  CallToActionBlock as CTABlockProps,
  MediaBlock as MediaBlockProps,
  FileBlock as FileBlockProps,
} from '@/payload-types'
import { BannerBlock } from '@/blocks/Banner/Component'
import { CallToActionBlock } from '@/blocks/CallToAction/Component'
import { AccordionBlock } from '@/blocks/AccordionBlock/Component'
import { FileBlock } from '@/blocks/FileBlock/Component'
import { cn } from '@/utilities/ui'

import {defaultColors} from "@payloadcms/richtext-lexical/client";
import type { StateValues, TextStateFeatureProps } from 'node_modules/@payloadcms/richtext-lexical/dist/features/textState/feature.server'

const colorState: TextStateFeatureProps['state'] = {
  color: {
    ...defaultColors.text,
  },
  background: {
    ...defaultColors.background,
  }
}

type NodeTypes =
  | DefaultNodeTypes
  | SerializedBlockNode<CTABlockProps | MediaBlockProps | BannerBlockProps | CodeBlockProps | AccordionBlockProps | FileBlockProps>

const internalDocToHref = ({ linkNode }: { linkNode: SerializedLinkNode }) => {
  const { value, relationTo } = linkNode.fields.doc!
  if (typeof value !== 'object') {
    throw new Error('Expected value to be an object')
  }
  const slug = value.slug
  return relationTo === 'posts' ? `/posts/${slug}` : `/${slug}`
}

const jsxConverters: JSXConvertersFunction<NodeTypes> = ({ defaultConverters }) => ({
  ...defaultConverters,
  ...LinkJSXConverter({ internalDocToHref }),
  blocks: {
    banner: ({ node }) => <BannerBlock className="col-start-2 mb-4" {...node.fields} />,
    mediaBlock: ({ node }) => (
      <MediaBlock
        className="col-start-1 col-span-3"
        imgClassName="m-0"
        {...node.fields}
        captionClassName="mx-auto max-w-[48rem]"
        enableGutter={false}
        disableInnerContainer={true}
      />
    ),
    code: ({ node }) => <CodeBlock className="col-start-2" {...node.fields} />,
    cta: ({ node }) => <CallToActionBlock {...node.fields} />,
    accordion: ({ node }) => <AccordionBlock {...node.fields} />,
    fileBlock: ({ node }) => <FileBlock {...node.fields} />,
  },
})

type Props = {
  data: DefaultTypedEditorState
  enableGutter?: boolean
  enableProse?: boolean
} & React.HTMLAttributes<HTMLDivElement>

export default function RichText(props: Props) {
  const { className, enableProse = true, enableGutter = true, ...rest } = props
  return (
    <ConvertRichText
      converters={jsxConverters}
      className={cn(
        'payload-richtext',
        "prose prose-a:relative prose-a:inline-block prose-a:text-[#E6B31E] prose-a:no-underline", 
        "prose-a:after:content-[''] prose-a:after:absolute prose-a:after:left-0 prose-a:after:bottom-0 prose-a:after:h-[4px] prose-a:after:w-0 prose-a:after:bg-[#E6B31E] prose-a:after:transition-all", 
        "prose-a:after:duration-300 prose-a:after:rounded-full",
        "hover:prose-a:after:w-full hover:prose-a:-rotate-3 prose-a:transition-transform prose-a:duration-300",
        "prose-headings:mt-8 first:prose-headings:mt-0 prose-headings:mb-3",
        "prose-h1:text-3xl md:prose-h1:text-4xl", 
        "prose-h2:text-2xl md:prose-h2:text-3xl",
        "prose-h3:text-xl md:prose-h3:text-2xl",
        "prose-h1:font-extrabold prose-h2:font-bold prose-h3:font-bold",
        {
          container: enableGutter,
          'max-w-none': !enableGutter,
          'mx-auto prose md:prose-md dark:prose-invert': enableProse,
        },
        className,

      )}
      {...rest}
    />
  )
}
