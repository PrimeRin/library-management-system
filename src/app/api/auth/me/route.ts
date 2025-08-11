import { NextResponse } from "next/server"

export async function GET(request: Request) {
  const cookieHeader = request.headers.get("cookie") || ""
  const pieces = cookieHeader.split(/;\s*/)
  const cookie = pieces.find((p) => p.startsWith("lms_auth="))
  if (!cookie) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }
  try {
    const encoded = cookie.split("=")[1]
    const buf = Buffer.from(encoded, "base64").toString("utf8")
    const payload = JSON.parse(buf)
    return NextResponse.json({ user: payload })
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }
}


