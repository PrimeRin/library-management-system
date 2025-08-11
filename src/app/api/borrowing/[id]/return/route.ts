import prisma from "@/lib/prisma"
import { NextResponse } from "next/server"

// POST: mark borrowing as returned
export async function POST(_: Request, { params }: { params: { id: string } }) {
  const id = Number(params.id)
  const now = new Date()
  const borrowing = await prisma.borrowing.findUnique({ where: { id } })
  if (!borrowing) return NextResponse.json({ error: "Borrowing not found" }, { status: 404 })

  // If overdue, record a simple penalty example (config could be more advanced)
  const isOverdue = borrowing.dueDate < now
  const txResult = await prisma.$transaction(async (tx) => {
    const updated = await tx.borrowing.update({
      where: { id },
      data: { status: "RETURNED", returnedDate: now },
    })

    if (isOverdue) {
      const daysLate = Math.ceil((now.getTime() - borrowing.dueDate.getTime()) / (1000 * 60 * 60 * 24))
      const amount = Math.max(0, daysLate) * 1 // 1 currency unit per day
      await tx.penalty.create({
        data: {
          borrowingId: id,
          amount,
          reason: `Overdue by ${Math.max(0, daysLate)} day(s)`
        },
      })
    }
    return updated
  })

  return NextResponse.json(txResult)
}


