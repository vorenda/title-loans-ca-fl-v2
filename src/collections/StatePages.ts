import type { CollectionConfig } from 'payload'

export const StatePages: CollectionConfig = {
  slug: 'state-pages',
  admin: {
    useAsTitle: 'state',
    defaultColumns: ['state', 'stateCode', 'status'],
    group: 'Content',
  },
  access: {
    read: () => true,
    create: ({ req: { user } }) => Boolean(user),
    update: ({ req: { user } }) => Boolean(user),
    delete: ({ req: { user } }) => Boolean(user),
  },
  hooks: {
    beforeChange: [
      ({ data, operation }) => {
        if (operation === 'create' && data?.state && !data?.slug) {
          data.slug = data.state
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/(^-|-$)/g, '')
        }
        return data
      },
    ],
  },
  fields: [
    {
      name: 'state',
      type: 'text',
      required: true,
    },
    {
      name: 'stateCode',
      type: 'text',
      required: true,
      maxLength: 2,
      admin: {
        description: '2-letter state code',
      },
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'heroTitle',
      type: 'text',
      admin: {
        description: 'Main hero heading',
      },
    },
    {
      name: 'heroDescription',
      type: 'textarea',
      admin: {
        description: 'Hero section subtext',
      },
    },
    // YMYL Compliance Fields
    {
      name: 'complianceInfo',
      type: 'richText',
      admin: {
        description: 'State-specific compliance and regulatory information (YMYL)',
      },
    },
    {
      name: 'maxLoanAmount',
      type: 'number',
      admin: {
        description: 'Maximum loan amount allowed in this state',
      },
    },
    {
      name: 'maxAPR',
      type: 'number',
      admin: {
        description: 'Maximum APR allowed in this state (if regulated)',
      },
    },
    {
      name: 'licensingRequirements',
      type: 'richText',
      admin: {
        description: 'Licensing requirements for title lenders in this state',
      },
    },
    {
      name: 'consumerRights',
      type: 'richText',
      admin: {
        description: 'Consumer protection rights specific to this state',
      },
    },
    {
      name: 'regulatoryBody',
      type: 'text',
      admin: {
        description: 'State regulatory agency name',
      },
    },
    {
      name: 'regulatoryContact',
      type: 'text',
      admin: {
        description: 'Regulatory agency contact info or URL',
      },
    },
    {
      name: 'disclaimers',
      type: 'richText',
      admin: {
        description: 'Required state-specific disclaimers',
      },
    },
    // SEO
    {
      name: 'metaTitle',
      type: 'text',
      maxLength: 70,
      admin: {
        description: 'SEO title (max 70 characters)',
        position: 'sidebar',
      },
    },
    {
      name: 'metaDescription',
      type: 'textarea',
      maxLength: 160,
      admin: {
        description: 'SEO description (max 160 characters)',
        position: 'sidebar',
      },
    },
    {
      name: 'status',
      type: 'select',
      defaultValue: 'draft',
      options: [
        { label: 'Draft', value: 'draft' },
        { label: 'Published', value: 'published' },
      ],
      admin: {
        position: 'sidebar',
      },
    },
  ],
}
