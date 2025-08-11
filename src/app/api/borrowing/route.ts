import prisma from "@/lib/prisma"
import { NextResponse } from "next/server"

// GET: list borrowings
export async function GET() {
  const rows = await prisma.borrowing.findMany({
    include: { user: true, book: true, penalties: true },
  })
  return NextResponse.json(rows)
}

// POST: create borrowing (issue a book)
export async function POST(request: Request) {
  const data = await request.json()
  // Ensure user and book exist
  const [user, book] = await Promise.all([
    prisma.user.findUnique({ where: { id: Number(data.userId) } }),
    prisma.book.findUnique({ where: { id: Number(data.bookId) } }),
  ])
  if (!user || !book) {
    return NextResponse.json({ error: "Invalid user or book" }, { status: 400 })
  }
  // Prevent issuing if there is an active borrowing of the same book
  const active = await prisma.borrowing.findFirst({
    where: {
      userId: Number(data.userId),
      bookId: Number(data.bookId),
      status: { in: ["ISSUED", "RENEWED", "OVERDUE"] },
    },
  })
  if (active) {
    return NextResponse.json({ error: "Book already issued and not yet returned" }, { status: 409 })
  }
  const issuedDate = new Date(data.issuedDate ?? Date.now())
  const dueDate = data.dueDate ? new Date(data.dueDate) : new Date(issuedDate)
  if (!data.dueDate) dueDate.setDate(dueDate.getDate() + 14)
  const created = await prisma.borrowing.create({
    data: {
      userId: Number(data.userId),
      bookId: Number(data.bookId),
      issuedDate,
      dueDate,
      status: "ISSUED",
    },
  })
  return NextResponse.json(created, { status: 201 })
}


