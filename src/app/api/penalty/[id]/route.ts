import prisma from "@/lib/prisma"
import { NextResponse } from "next/server"

export async function GET(_: Request, { params }: { params: { id: string } }) {
  const row = await prisma.penalty.findUnique({
    where: { id: Number(params.id) },
    include: { borrowing: true },
  })
  if (!row) return NextResponse.json({ error: "Penalty not found" }, { status: 404 })
  return NextResponse.json(row)
}

export async function PUT(request: Request, { params }: { params: { id: string } }) {
  const data = await request.json()
  const updated = await prisma.penalty.update({
    where: { id: Number(params.id) },
    data: {
      amount: typeof data.amount === "number" ? data.amount : undefined,
      reason: data.reason,
      isPaid: typeof data.isPaid === "boolean" ? data.isPaid : undefined,
    },
  })
  return NextResponse.json(updated)
}

export async function DELETE(_: Request, { params }: { params: { id: string } }) {
  await prisma.penalty.delete({ where: { id: Number(params.id) } })
  return NextResponse.json({ message: "Penalty deleted" })
}


