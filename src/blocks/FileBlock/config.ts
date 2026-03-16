import type { Block } from 'payload'

export const FileBlock: Block = {
    slug: 'fileBlock',
    interfaceName: 'FileBlock',
    fields: [
        {
            name: 'displayMode',
            type: 'select',
            defaultValue: 'list',
            options: [
                { label: 'Bullet List', value: 'list' },
                { label: 'Inline (Row)', value: 'inline' },
            ],
        },
        {
            name: 'files',
            type: 'array',
            fields: [
                {
                    name: 'size',
                    type: 'select',
                    defaultValue: 'full',
                    options: [
                        { label: 'Full Width', value: 'full' },
                        { label: 'Half Width', value: 'half' },
                        { label: 'One Third', value: 'oneThird' },
                    ],
                },
                {
                    name: 'action',
                    type: 'select',
                    defaultValue: 'download',
                    options: [
                        { label: 'Download File', value: 'download' },
                        { label: 'Open in New Tab', value: 'open' },
                    ],
                },
                {
                    name: 'file',
                    type: 'upload',
                    relationTo: 'media',
                    required: true,
                },
                {
                    name: 'label',
                    type: 'text',
                }
            ]
        }
    ],
}