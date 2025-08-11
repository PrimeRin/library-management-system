import prisma from "@/lib/prisma"
import { NextResponse } from "next/server"

export async function GET(_: Request, { params }: { params: { id: string } }) {
  const row = await prisma.borrowing.findUnique({
    where: { id: Number(params.id) },
    include: { user: true, book: true, penalties: true },
  })
  if (!row) return NextResponse.json({ error: "Borrowing not found" }, { status: 404 })
  return NextResponse.json(row)
}

export async function PUT(request: Request, { params }: { params: { id: string } }) {
  const data = await request.json()
  const updated = await prisma.borrowing.update({
    where: { id: Number(params.id) },
    data: {
      userId: data.userId,
      bookId: data.bookId,
      issuedDate: data.issuedDate ? new Date(data.issuedDate) : undefined,
      dueDate: data.dueDate ? new Date(data.dueDate) : undefined,
      returnedDate: data.returnedDate ? new Date(data.returnedDate) : undefined,
      status: data.status,
      renewalCount: typeof data.renewalCount === "number" ? data.renewalCount : undefined,
    },
  })
  return NextResponse.json(updated)
}

export async function DELETE(_: Request, { params }: { params: { id: string } }) {
  await prisma.borrowing.delete({ where: { id: Number(params.id) } })
  return NextResponse.json({ message: "Borrowing deleted" })
}


