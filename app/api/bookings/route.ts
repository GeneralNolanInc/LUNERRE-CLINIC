import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    const booking = await prisma.booking.create({
      data: {
        customerName: body.name,
        customerEmail: body.email,
        customerPhone: body.phone,
        treatmentId: body.treatmentId || 'default-treatment',
        bookingDate: new Date(body.date),
        timeSlot: body.time,
        notes: body.notes,
        status: 'pending'
      }
    })
    
    return NextResponse.json({ success: true, booking })
  } catch (error) {
    console.error('Booking error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create booking' },
      { status: 500 }
    )
  }
}

export async function GET() {
  try {
    const bookings = await prisma.booking.findMany({
      include: { treatment: true },
      orderBy: { createdAt: 'desc' }
    })
    
    return NextResponse.json({ success: true, bookings })
  } catch (error) {
    console.error('Fetch bookings error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch bookings' },
      { status: 500 }
    )
  }
}