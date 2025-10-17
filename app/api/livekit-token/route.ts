import { AccessToken } from "livekit-server-sdk"
import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { room, username } = await request.json()
    const apiKey = process.env.LIVEKIT_API_KEY
    const apiSecret = process.env.LIVEKIT_API_SECRET
    const wsUrl = process.env.NEXT_PUBLIC_LIVEKIT_URL
    console.log("Token request - Environment check:")
    console.log("LIVEKIT_API_KEY exists:", !!apiKey, "length:", apiKey?.length)
    console.log("LIVEKIT_API_SECRET exists:", !!apiSecret, "length:", apiSecret?.length)
    console.log("NEXT_PUBLIC_LIVEKIT_URL exists:", !!wsUrl)
    if (!apiKey || !apiSecret || !wsUrl) {
      console.error("[v0] Missing LiveKit environment variables")
      return NextResponse.json(
        { error: "LiveKit is not properly configured. Please run setup first." },
        { status: 500 },
      )
    }
    if (apiKey.length < 10) {
      console.error("[v0] API Key is too short. Expected 10+ characters, got:", apiKey.length)
      return NextResponse.json(
        {
          error: `LiveKit API Key is invalid (${apiKey.length} chars). Please verify your API key from your LiveKit dashboard.`,
        },
        { status: 500 },
      )
    }
    console.log("[v0] Creating AccessToken for user:", username, "in room:", room)
    const at = new AccessToken(apiKey, apiSecret, {
      identity: username,
      ttl: 86400, 
    })
    at.addGrant({
      room,
      roomJoin: true,
      canPublish: true,
      canPublishData: true,
      canSubscribe: true,
    })
    const token = await at.toJwt()
    console.log("[v0] Token generated successfully. Token length:", token?.length)
    console.log("[v0] Token preview (first 50 chars):", token?.substring(0, 50))
    if (!token || typeof token !== "string") {
      throw new Error("Token generation returned invalid value")
    }
    return NextResponse.json({ token, wsUrl })
  } catch (error) {
    console.error("[v0] Error generating LiveKit token:", error)
    const errorMessage = error instanceof Error ? error.message : "Unknown error"
    console.error("[v0] Full error:", error)
    return NextResponse.json({ error: `Failed to generate token: ${errorMessage}` }, { status: 500 })
  }
}
