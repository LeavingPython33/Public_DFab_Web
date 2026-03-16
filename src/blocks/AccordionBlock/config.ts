import type { Block } from 'payload'
import {
  BlocksFeature,
  FixedToolbarFeature,
  HeadingFeature,
  InlineToolbarFeature,
  lexicalEditor,
  OrderedListFeature,
  UnorderedListFeature,
  UploadFeature,
} from '@payloadcms/richtext-lexical'
import { CallToAction } from '../CallToAction/config'
import { FileBlock } from '../FileBlock/config'
import { Banner } from '../Banner/config'

export const AccordionBlock: Block = {
  slug: 'accordion',
  interfaceName: 'AccordionBlock', // Added for consistent TypeScript generation
  labels: {
    singular: 'Accordion',
    plural: 'Accordions',
  },
  fields: [
    {
      name: 'layout',
      type: 'select',
      required: true,
      options: [
        { label: 'Default', value: 'default' },
        { label: 'Archive (Vertical)', value: 'archive' },
      ],
      defaultValue: 'default',
    },
    {
      name: 'items',
      type: 'array',
      label: 'Accordion Items',
      minRows: 1,
      labels: {
        singular: 'Item',
        plural: 'Items',
      },
      fields: [
        {
          name: 'title',
          type: 'text',
          required: true,
        },
        {
          name: 'style',
          type: 'select',
          options: [
            { label: 'Default', value: 'default' },
            { label: 'Box', value: 'box' },
          ],
          defaultValue: 'default',
        },
        {
          name: 'size',
          type: 'select',
          options: [
            { label: 'Full', value: 'full' },
            { label: 'Half', value: 'half' },
            { label: 'One Third', value: 'oneThird' },
            { label: 'Two Thirds', value: 'twoThirds' },
          ],
          defaultValue: 'full',
        },
        {
          name: 'media',
          type: 'upload',
          relationTo: 'media',
          required: false,
        },
        {
          name: 'content',
          type: 'richText',
          required: false,
          // Applying the same editor style as the Archive block
          editor: lexicalEditor({
            features: ({ rootFeatures }) => {
              return [
                ...rootFeatures,
                HeadingFeature({ enabledHeadingSizes: ['h1', 'h2', 'h3', 'h4'] }),
                FixedToolbarFeature(),
                InlineToolbarFeature(),
                UnorderedListFeature(),
                OrderedListFeature(),
                UploadFeature(),
                BlocksFeature({ blocks: [CallToAction, FileBlock, Banner] }),
              ]
            },
          }),
        },
      ],
    },
  ],
}