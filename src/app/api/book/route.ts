import prisma from "@/lib/prisma"
import { NextResponse } from "next/server"

// GET: List all books
export async function GET() {
  const books = await prisma.book.findMany({
    include: { borrowings: true },
  })
  return NextResponse.json(books)
}

// POST: Create a new book
export async function POST(request: Request) {
  const data = await request.json()
  const created = await prisma.book.create({
    data: {
      title: data.title,
      isbn: data.isbn,
      authorName: data.authorName,
    },
  })
  return NextResponse.json(created, { status: 201 })
}


