import { NextRequest, NextResponse } from 'next/server'
import { submitLead } from '@/lib/payload'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Validate required fields
    if (!body.name || !body.email || !body.phone) {
      return NextResponse.json(
        { error: 'Name, email, and phone are required' },
        { status: 400 }
      )
    }

    // Submit lead to Payload CMS
    const lead = await submitLead({
      name: body.name,
      email: body.email,
      phone: body.phone,
      city: body.city,
      state: body.state,
      loanAmount: body.loanAmount,
      vehicleYear: body.vehicleYear,
      vehicleMake: body.vehicleMake,
      vehicleModel: body.vehicleModel,
      source: body.source || 'website',
    })

    return NextResponse.json(
      { success: true, id: lead.id },
      { status: 201 }
    )
  } catch (error) {
    console.error('Error submitting lead:', error)
    return NextResponse.json(
      { error: 'Failed to submit application' },
      { status: 500 }
    )
  }
}
