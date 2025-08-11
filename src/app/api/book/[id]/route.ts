import prisma from "@/lib/prisma"
import { NextResponse } from "next/server"

// GET: Get a single book
export async function GET(_: Request, { params }: { params: { id: string } }) {
  const book = await prisma.book.findUnique({
    where: { id: Number(params.id) },
    include: { borrowings: true },
  })
  if (!book) return NextResponse.json({ error: "Book not found" }, { status: 404 })
  return NextResponse.json(book)
}

// PUT: Update a book
export async function PUT(request: Request, { params }: { params: { id: string } }) {
  const data = await request.json()
  const updated = await prisma.book.update({
    where: { id: Number(params.id) },
    data: {
      title: data.title,
      isbn: data.isbn,
      authorName: data.authorName,
    },
  })
  return NextResponse.json(updated)
}

// DELETE: Delete a book
export async function DELETE(_: Request, { params }: { params: { id: string } }) {
  await prisma.book.delete({ where: { id: Number(params.id) } })
  return NextResponse.json({ message: "Book deleted" })
}


