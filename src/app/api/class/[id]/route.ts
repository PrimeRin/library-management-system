import prisma from "@/lib/prisma"
import { NextResponse } from "next/server"

export async function GET(_: Request, { params }: { params: { id: string } }) {
  const cls = await prisma.class.findUnique({
    where: { id: Number(params.id) },
    include: { students: true },
  })
  if (!cls) return NextResponse.json({ error: "Class not found" }, { status: 404 })
  return NextResponse.json(cls)
}

export async function PUT(request: Request, { params }: { params: { id: string } }) {
  const data = await request.json()
  const updated = await prisma.class.update({
    where: { id: Number(params.id) },
    data: {
      className: data.className,
    },
  })
  return NextResponse.json(updated)
}

export async function DELETE(_: Request, { params }: { params: { id: string } }) {
  await prisma.class.delete({ where: { id: Number(params.id) } })
  return NextResponse.json({ message: "Class deleted" })
}


