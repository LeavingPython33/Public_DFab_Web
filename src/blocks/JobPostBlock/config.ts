import type { Block } from 'payload'
import {
  FixedToolbarFeature,
  HeadingFeature,
  InlineToolbarFeature,
  lexicalEditor,
  OrderedListFeature,
  UnorderedListFeature,
} from '@payloadcms/richtext-lexical'

export const JobPostBlock: Block = {
  slug: 'jobPost',
  interfaceName: 'JobPostBlock',
  labels: {
    singular: 'Job Post',
    plural: 'Job Posts',
  },
  fields: [
    {
      type: 'row',
      fields: [
        {
          name: 'companyName',
          type: 'text',
          required: true,
          admin: { width: '50%' },
        },
        {
          name: 'companyColor',
          type: 'text',
          required: true,
          admin: { width: '50%' },
        },
      ],
    },
    {
      name: 'companyLogo',
      type: 'upload',
      relationTo: 'media',
      required: false,
    },
    {
      type: 'collapsible',
      label: "Professor's Endorsement",
      fields: [
        {
          name: 'professorName',
          type: 'text',
          defaultValue: "Professor's Note",
          admin: {
            description: 'The title or name shown above the endorsement text.',
          },
        },
        {
          name: 'endorsementText',
          type: 'textarea', 
          label: 'Endorsement / "The Why"',
          admin: {
            description: 'Explain why this company is endorsed (the professor\'s perspective).',
          },
        },
      ],
    },
    {
      name: 'jobListings',
      type: 'array',
      label: 'Job Listings',
      labels: {
        singular: 'Job Card',
        plural: 'Job Cards',
      },
      fields: [
        {
          name: 'cardSize',
          type: 'select',
          label: 'Card Size',
          defaultValue: 'full',
          options: [
            { label: 'Full Width', value: 'full' },
            { label: 'Half Width', value: 'half' },
            { label: 'One Third', value: 'oneThird' },
          ],
        },
        {
          type: 'row',
          fields: [
            {
              name: 'jobTitle',
              type: 'text',
              required: true,
              admin: { width: '50%' },
            },
            {
              name: 'location',
              type: 'text',
              admin: { width: '50%' },
            },
          ],
        },
        {
          name: 'employmentType',
          type: 'select',
          label: 'Employment Type',
          options: [
            { label: 'Full-time', value: 'fullTime' },
            { label: 'Part-time', value: 'partTime' },
            { label: 'Contract', value: 'contract' },
          ],
        },
        {
          name: 'applyLink',
          type: 'text',
          label: 'Application Link',
          required: true,
        },
        {
          name: 'description',
          type: 'richText',
          editor: lexicalEditor({
            features: ({ rootFeatures }) => [
              ...rootFeatures,
              HeadingFeature({ enabledHeadingSizes: ['h3', 'h4'] }),
              FixedToolbarFeature(),
              InlineToolbarFeature(),
              UnorderedListFeature(),
              OrderedListFeature(),
            ],
          }),
        },
      ],
    },
  ],
}