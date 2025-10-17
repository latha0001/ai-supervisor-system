import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { apiKey, apiSecret, liveKitUrl } = await request.json()
    console.log("[v0] Setup endpoint called")
    console.log("[v0] LiveKit URL:", liveKitUrl)
    console.log("[v0] API Key length:", apiKey?.length)
    console.log("[v0] API Secret length:", apiSecret?.length)
    process.env.LIVEKIT_API_KEY = apiKey
    process.env.LIVEKIT_API_SECRET = apiSecret
    process.env.NEXT_PUBLIC_LIVEKIT_URL = liveKitUrl
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("[v0] Setup error:", error)
    return NextResponse.json({ error: "Setup failed" }, { status: 500 })
  }
}
