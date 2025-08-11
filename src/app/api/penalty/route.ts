import prisma from "@/lib/prisma"
import { NextResponse } from "next/server"

export async function GET() {
  const rows = await prisma.penalty.findMany({ include: { borrowing: true } })
  return NextResponse.json(rows)
}

export async function POST(request: Request) {
  const data = await request.json()
  const created = await prisma.penalty.create({
    data: {
      borrowingId: data.borrowingId,
      amount: data.amount,
      reason: data.reason,
      isPaid: Boolean(data.isPaid ?? false),
    },
  })
  return NextResponse.json(created, { status: 201 })
}


