import prisma from "@/lib/prisma"
import { NextResponse } from "next/server"

// POST: renew borrowing (extend due date and increment renewalCount)
export async function POST(request: Request, { params }: { params: { id: string } }) {
  const id = Number(params.id)
  const body = await request.json().catch(() => ({}))
  const extendDays: number = Number(body.extendDays ?? 7)
  const maxRenewals: number = Number(body.maxRenewals ?? 3)

  const borrowing = await prisma.borrowing.findUnique({ where: { id } })
  if (!borrowing) return NextResponse.json({ error: "Borrowing not found" }, { status: 404 })
  if (borrowing.status === "RETURNED") {
    return NextResponse.json({ error: "Already returned" }, { status: 400 })
  }
  if (borrowing.renewalCount >= maxRenewals) {
    return NextResponse.json({ error: "Renewal limit reached" }, { status: 400 })
  }

  const currentDue = borrowing.dueDate
  const newDue = new Date(currentDue)
  newDue.setDate(newDue.getDate() + extendDays)

  const updated = await prisma.borrowing.update({
    where: { id },
    data: {
      dueDate: newDue,
      renewalCount: borrowing.renewalCount + 1,
      status: "RENEWED",
    },
  })
  return NextResponse.json(updated)
}


