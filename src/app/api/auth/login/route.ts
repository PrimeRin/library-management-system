import prisma from "@/lib/prisma"
import { NextResponse } from "next/server"

// Minimal login: checks admin user by email/password. In production, use hashing & sessions.
export async function POST(request: Request) {
  const { email, password } = await request.json()
  if (!email || !password) {
    return NextResponse.json({ error: "Email and password are required" }, { status: 400 })
  }

  const user = await prisma.user.findFirst({
    where: { email, role: "ADMIN" },
  })

  if (!user || user.password !== password) {
    return NextResponse.json({ error: "Invalid credentials" }, { status: 401 })
  }

  const { password: _omit, ...safeUser } = user as any

  const response = NextResponse.json({ user: safeUser })
  // Extremely simple session cookie. Replace with proper auth in production.
  const cookieValue = Buffer.from(JSON.stringify({ id: user.id, role: user.role, ts: Date.now() })).toString("base64")
  response.cookies.set("lms_auth", cookieValue, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 8, // 8 hours
  })
  return response
}


