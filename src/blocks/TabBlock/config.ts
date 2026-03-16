// TabsBlock.tsx (Config)
import type { Block } from 'payload'
import { CallToAction } from '../CallToAction/config'
import { Banner } from '../Banner/config'
import { Archive } from '../ArchiveBlock/config'
import { Content } from '../Content/config'

export const TabsBlock: Block = {
  slug: 'tabs',
  interfaceName: 'TabsBlock',
  labels: {
    singular: 'Tab Group',
    plural: 'Tab Groups',
  },
  fields: [
    {
      name: 'tabs',
      type: 'array',
      label: 'Tabs',
      minRows: 1,
      fields: [
        {
          name: 'label',
          type: 'text',
          required: true,
          label: 'Tab Label',
        },
        {
          name: 'sections', 
          type: 'array',
          label: 'Tab Sections (Sub-Navigation Items)',
          minRows: 1,
          fields: [
            {
              name: 'navLabel',
              type: 'text',
              label: 'Navigation Label',
              required: true,
              admin: {
                description: 'The text that appears in the sub-navigation pill.',
              },
            },
            {
              name: 'blocks',
              type: 'blocks',
              label: 'Section Content',
              blocks: [Archive, CallToAction, Banner, Content],
              required: true,
            },
          ],
        },
      ],
    },
  ],
}