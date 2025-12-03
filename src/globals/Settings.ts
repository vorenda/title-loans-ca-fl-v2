import type { GlobalConfig } from 'payload'

export const Settings: GlobalConfig = {
  slug: 'settings',
  access: {
    read: () => true,
    update: ({ req: { user } }) => Boolean(user),
  },
  fields: [
    // Basic Info
    {
      name: 'siteName',
      type: 'text',
      defaultValue: 'Title Loans',
    },
    {
      name: 'siteDescription',
      type: 'textarea',
    },
    {
      name: 'logo',
      type: 'upload',
      relationTo: 'media',
    },
    // Contact Info
    {
      name: 'primaryPhone',
      type: 'text',
      admin: {
        description: 'Main contact phone number',
      },
    },
    {
      name: 'primaryEmail',
      type: 'email',
    },
    {
      name: 'businessHours',
      type: 'text',
      admin: {
        description: 'e.g., Mon-Fri 9am-6pm, Sat 10am-4pm',
      },
    },
    // Address
    {
      name: 'address',
      type: 'group',
      fields: [
        {
          name: 'street',
          type: 'text',
        },
        {
          name: 'city',
          type: 'text',
        },
        {
          name: 'state',
          type: 'text',
        },
        {
          name: 'zip',
          type: 'text',
        },
      ],
    },
    // Social Links
    {
      name: 'socialLinks',
      type: 'array',
      fields: [
        {
          name: 'platform',
          type: 'select',
          options: [
            { label: 'Facebook', value: 'facebook' },
            { label: 'Twitter', value: 'twitter' },
            { label: 'Instagram', value: 'instagram' },
            { label: 'LinkedIn', value: 'linkedin' },
            { label: 'YouTube', value: 'youtube' },
          ],
          required: true,
        },
        {
          name: 'url',
          type: 'text',
          required: true,
        },
      ],
    },
    // SEO Defaults
    {
      name: 'defaultMetaTitle',
      type: 'text',
      maxLength: 70,
      admin: {
        description: 'Default SEO title template',
      },
    },
    {
      name: 'defaultMetaDescription',
      type: 'textarea',
      maxLength: 160,
      admin: {
        description: 'Default SEO description',
      },
    },
    // Legal / Compliance
    {
      name: 'footerDisclaimer',
      type: 'richText',
      admin: {
        description: 'YMYL disclaimer text shown in footer',
      },
    },
    // Analytics
    {
      name: 'googleAnalyticsId',
      type: 'text',
      admin: {
        description: 'Google Analytics tracking ID (e.g., G-XXXXXXXX)',
      },
    },
    // Trust Badges
    {
      name: 'trustBadges',
      type: 'array',
      fields: [
        {
          name: 'name',
          type: 'text',
          required: true,
        },
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
        },
        {
          name: 'imageUrl',
          type: 'text',
          admin: {
            description: 'External image URL (if not uploading)',
          },
        },
      ],
    },
  ],
}
