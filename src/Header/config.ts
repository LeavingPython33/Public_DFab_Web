import type { GlobalConfig } from 'payload'
import { link } from '@/fields/link'
import { revalidateHeader } from './hooks/revalidateHeader'

export const Header: GlobalConfig = {
  slug: 'header',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'navItems',
      type: 'array',
      maxRows: 6,
      fields: [
        {
          name: 'label',
          type: 'text',
          required: true,
          admin: {
            description: 'The text displayed in the nav bar',
            condition: (_, { isDropdown }) => Boolean(isDropdown),
          },
        },  
        {
          name: 'isDropdown',
          type: 'checkbox',
          label: 'Use as Dropdown?',
          defaultValue: false,
        },
        // Standard Link: Only shows if 'isDropdown' is NOT checked
        link({
          appearances: false,
          overrides: {
            admin: {
              condition: (_, { isDropdown }) => !Boolean(isDropdown),
            },
          },
        }),
        // Sub-menu items: Only shows if 'isDropdown' IS checked
        {
          name: 'menuItems',
          label: 'Dropdown Menu Items',
          type: 'array',
          admin: {
            condition: (_, { isDropdown }) => Boolean(isDropdown),
          },
          fields: [
            link({
              appearances: false,
            }),
          ],
        },
      ],
    },
  ],
  hooks: {
    afterChange: [revalidateHeader],
  },
}