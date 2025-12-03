import type { CollectionConfig } from 'payload'

export const Leads: CollectionConfig = {
  slug: 'leads',
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'email', 'city', 'state', 'status', 'createdAt'],
    group: 'CRM',
  },
  access: {
    read: ({ req: { user } }) => Boolean(user),
    create: () => true, // Public can submit leads
    update: ({ req: { user } }) => Boolean(user),
    delete: ({ req: { user } }) => Boolean(user),
  },
  hooks: {
    afterChange: [
      async ({ doc, operation }) => {
        if (operation === 'create') {
          console.log('New lead received:', doc.email)

          // Webhook notification if configured
          if (process.env.WEBHOOK_NEW_LEAD) {
            try {
              await fetch(process.env.WEBHOOK_NEW_LEAD, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(doc),
              })
            } catch (error) {
              console.error('Webhook failed:', error)
            }
          }
        }
      },
    ],
  },
  fields: [
    // Contact Info
    {
      name: 'name',
      type: 'text',
      required: true,
    },
    {
      name: 'email',
      type: 'email',
      required: true,
    },
    {
      name: 'phone',
      type: 'text',
      required: true,
    },
    // Location
    {
      name: 'city',
      type: 'text',
    },
    {
      name: 'state',
      type: 'text',
    },
    // Loan Details
    {
      name: 'loanAmount',
      type: 'number',
      admin: {
        description: 'Requested loan amount in USD',
      },
    },
    // Vehicle Info
    {
      name: 'vehicleYear',
      type: 'number',
      admin: {
        description: 'Vehicle year (e.g., 2020)',
      },
    },
    {
      name: 'vehicleMake',
      type: 'text',
      admin: {
        description: 'Vehicle make (e.g., Toyota)',
      },
    },
    {
      name: 'vehicleModel',
      type: 'text',
      admin: {
        description: 'Vehicle model (e.g., Camry)',
      },
    },
    // Source Tracking
    {
      name: 'source',
      type: 'text',
      admin: {
        description: 'Source page or form identifier',
        position: 'sidebar',
      },
    },
    // CRM Status
    {
      name: 'status',
      type: 'select',
      defaultValue: 'new',
      options: [
        { label: 'New', value: 'new' },
        { label: 'Contacted', value: 'contacted' },
        { label: 'Qualified', value: 'qualified' },
        { label: 'Converted', value: 'converted' },
        { label: 'Closed', value: 'closed' },
      ],
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'notes',
      type: 'textarea',
      admin: {
        description: 'Internal notes about this lead',
      },
    },
  ],
  timestamps: true,
}
