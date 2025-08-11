import prisma from "@/lib/prisma"
import { NextResponse } from "next/server"

// GET: List all classes
export async function GET() {
  const classes = await prisma.class.findMany({ include: { students: true } })
  return NextResponse.json(classes)
}

// POST: Create a class
export async function POST(request: Request) {
  const data = await request.json()
  const created = await prisma.class.create({
    data: {
      className: data.className,
    },
  })
  return NextResponse.json(created, { status: 201 })
}


