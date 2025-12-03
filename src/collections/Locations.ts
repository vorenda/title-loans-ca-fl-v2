import type { CollectionConfig } from 'payload'

export const Locations: CollectionConfig = {
  slug: 'locations',
  admin: {
    useAsTitle: 'city',
    defaultColumns: ['city', 'state', 'stateCode', 'status'],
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
        if (operation === 'create' && data?.city && data?.stateCode && !data?.slug) {
          data.slug = `${data.city}-${data.stateCode}`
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
      name: 'city',
      type: 'text',
      required: true,
    },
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
        description: '2-letter state code (e.g., TX, CA)',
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
      name: 'county',
      type: 'text',
    },
    {
      name: 'areaCode',
      type: 'text',
      maxLength: 3,
      admin: {
        description: 'Local phone area code (e.g., 214, 512)',
      },
    },
    {
      name: 'population',
      type: 'number',
    },
    {
      name: 'landmarks',
      type: 'array',
      admin: {
        description: 'Local landmarks for Anti-Doorway content',
      },
      fields: [
        {
          name: 'name',
          type: 'text',
          required: true,
        },
      ],
    },
    {
      name: 'majorHighways',
      type: 'array',
      admin: {
        description: 'Major highways (I-35, US-75, etc.)',
      },
      fields: [
        {
          name: 'name',
          type: 'text',
          required: true,
        },
      ],
    },
    {
      name: 'neighboringCities',
      type: 'array',
      admin: {
        description: 'Nearby cities for "Also serving" section',
      },
      fields: [
        {
          name: 'name',
          type: 'text',
          required: true,
        },
      ],
    },
    {
      name: 'localFacts',
      type: 'richText',
      admin: {
        description: 'Local facts for Anti-Doorway content',
      },
    },
    {
      name: 'latitude',
      type: 'number',
    },
    {
      name: 'longitude',
      type: 'number',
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
