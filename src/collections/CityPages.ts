import type { CollectionConfig } from 'payload'

export const CityPages: CollectionConfig = {
  slug: 'city-pages',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'slug', 'status'],
    group: 'Content',
    listSearchableFields: ['title', 'slug'],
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
        if (operation === 'create' && data?.title && !data?.slug) {
          data.slug = data.title
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/(^-|-$)/g, '')
        }
        return data
      },
    ],
    afterChange: [
      async ({ doc, operation }) => {
        // ISR revalidation on publish
        if (operation === 'update' && doc.status === 'published') {
          try {
            const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'
            await fetch(`${siteUrl}/api/revalidate?path=/locations/${doc.slug}`)
          } catch (error) {
            console.error('Revalidation failed:', error)
          }
        }
      },
    ],
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      admin: {
        description: 'Page title (e.g., "Title Loans in Dallas, TX")',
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
      name: 'location',
      type: 'relationship',
      relationTo: 'locations',
      required: true,
    },
    {
      name: 'statePage',
      type: 'relationship',
      relationTo: 'state-pages',
    },
    // Hero Section
    {
      name: 'heroHeadline',
      type: 'text',
      admin: {
        description: 'Main H1 headline',
      },
    },
    {
      name: 'heroSubheadline',
      type: 'text',
      admin: {
        description: 'Supporting headline text',
      },
    },
    // Content
    {
      name: 'mainContent',
      type: 'richText',
      admin: {
        description: 'Main page content',
      },
    },
    {
      name: 'localProofContent',
      type: 'richText',
      admin: {
        description: 'Anti-Doorway content with local landmarks, highways, facts',
      },
    },
    {
      name: 'complianceContent',
      type: 'richText',
      admin: {
        description: 'State-specific compliance disclaimers (YMYL)',
      },
    },
    // Services
    {
      name: 'services',
      type: 'relationship',
      relationTo: 'services',
      hasMany: true,
      admin: {
        description: 'Services available in this city - links UP to pillar pages',
      },
    },
    // FAQs
    {
      name: 'faqs',
      type: 'array',
      fields: [
        {
          name: 'question',
          type: 'text',
          required: true,
        },
        {
          name: 'answer',
          type: 'textarea',
          required: true,
        },
      ],
    },
    // Contact
    {
      name: 'phoneNumber',
      type: 'text',
      admin: {
        description: 'Local area code phone number - NOT 1-800!',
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
