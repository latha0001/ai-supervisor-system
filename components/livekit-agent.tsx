"use client"

import { useState, useRef } from "react"
import { Room, RoomEvent, type Participant } from "livekit-client"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Phone, PhoneOff, Mic, MicOff, AlertCircle, CheckCircle, Volume2 } from "lucide-react"
import { useHelpRequests } from "@/hooks/use-help-requests"

export function LiveKitAgent() {
  const [room, setRoom] = useState<Room | null>(null)
  const [isConnected, setIsConnected] = useState(false)
  const [isCallActive, setIsCallActive] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [participants, setParticipants] = useState<Participant[]>([])
  const [agentResponse, setAgentResponse] = useState("")
  const [requestSent, setRequestSent] = useState(false)
  const [error, setError] = useState("")
  const [isPlayingAudio, setIsPlayingAudio] = useState(false)
  const roomRef = useRef<Room | null>(null)
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const { createHelpRequest } = useHelpRequests()
  const speakResponse = async (text: string) => {
    try {
      setIsPlayingAudio(true)
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.rate = 1
      utterance.pitch = 1
      utterance.volume = 1
      utterance.onend = () => {
        setIsPlayingAudio(false)
      }
      utterance.onerror = () => {
        setIsPlayingAudio(false)
        console.error("[v0] Speech synthesis error")
      }
      window.speechSynthesis.cancel() // Cancel any ongoing speech
      window.speechSynthesis.speak(utterance)
    } catch (err) {
      setIsPlayingAudio(false)
      console.error("[v0] Text-to-speech error:", err)
    }
  }
  const connectToRoom = async () => {
    try {
      setError("")
      const tokenResponse = await fetch("/api/livekit-token", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          room: "salon-support",
          username: `agent-${Date.now()}`,
        }),
      })
      if (!tokenResponse.ok) {
        const errorData = await tokenResponse.json()
        throw new Error(errorData.error || "Failed to get LiveKit token")
      }
      const { token, wsUrl } = await tokenResponse.json()
      const newRoom = new Room({
        audio: true,
        video: false,
      })
      newRoom.on(RoomEvent.ParticipantsChanged, () => {
        setParticipants(Array.from(newRoom.participants.values()))
      })
      newRoom.on(RoomEvent.Disconnected, () => {
        setIsConnected(false)
        setIsCallActive(false)
        setParticipants([])
      })
      await newRoom.connect(wsUrl, token)
      roomRef.current = newRoom
      setRoom(newRoom)
      setIsConnected(true)
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Failed to connect to LiveKit"
      setError(errorMessage)
      console.error("[v0] LiveKit connection error:", errorMessage)
    }
  }
  const disconnectFromRoom = async () => {
    if (roomRef.current) {
      await roomRef.current.disconnect()
      roomRef.current = null
      setRoom(null)
      setIsConnected(false)
      setIsCallActive(false)
    }
  }
  const toggleMicrophone = async () => {
    if (!room || !room.localParticipant) {
      setError("Not connected to room or local participant not available")
      return
    }
    const audioTracks = room.localParticipant.audioTracks
    if (!audioTracks || audioTracks.size === 0) {
      setError("No audio tracks available")
      return
    }
    try {
      for (const track of audioTracks.values()) {
        await track.mute(!track.isMuted)
      }
      setIsMuted(!isMuted)
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Failed to toggle microphone"
      setError(errorMessage)
      console.error("[v0] Microphone toggle error:", errorMessage)
    }
  }
  const handleSimulateCall = async () => {
    setIsCallActive(true)
    setAgentResponse("")
    setRequestSent(false)
    await new Promise((resolve) => setTimeout(resolve, 1500))
    const responses = [
      "Our hours are Monday to Friday 9am to 6pm, Saturday 10am to 4pm.",
      "Haircuts are $45, color services start at $75.",
      "We offer haircuts, coloring, styling, treatments, and consultations.",
      "We're located at 123 Main Street with free parking.",
      "You can book appointments online or call us directly.",]
    const randomResponse = responses[Math.floor(Math.random() * responses.length)]
    if (Math.random() > 0.4) {
      setAgentResponse(`✓ AI Response: ${randomResponse}`)
      await speakResponse(randomResponse)
    } else {
      const unknownResponse = "I don't have that information. Let me check with my supervisor and get back to you."
      setAgentResponse(unknownResponse)
      await speakResponse(unknownResponse)
      await createHelpRequest({
        customerQuestion: "Customer asked about a service we don't have in our knowledge base",
        status: "pending",
        createdAt: new Date().toISOString(),
      })
      setRequestSent(true)
      console.log("[AI Agent] Help request created - escalating to supervisor")
    }
    setIsCallActive(false)
  }
  return (
    <div className="space-y-6">
      {error && (
        <Card className="p-4 bg-red-50 border-red-200">
          <div className="flex gap-3">
            <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-red-900">Connection Error</p>
              <p className="text-sm text-red-700">{error}</p>
              <p className="text-xs text-red-600 mt-2"> Please ensure your LiveKit environment variables are properly configured in your Vercel project settings.</p>
            </div>
          </div>
        </Card>
      )}
      <Card className="p-6">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold">LiveKit Voice Agent</h3>
              <p className="text-sm text-muted-foreground">Real-time voice communication with AI agent</p>
            </div>
            <Badge variant={isConnected ? "default" : "secondary"}>{isConnected ? "Connected" : "Disconnected"}</Badge>
          </div>
          <div className="flex gap-2 flex-wrap">
            {!isConnected ? (
              <Button onClick={connectToRoom} className="gap-2"> <Phone className="w-4 h-4" /> Connect to LiveKit</Button>
            ) : (
              <>
                <Button onClick={disconnectFromRoom} variant="destructive" className="gap-2"> <PhoneOff className="w-4 h-4" /> Disconnect </Button>
                <Button onClick={toggleMicrophone} variant="outline" className="gap-2 bg-transparent">
                  {isMuted ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                  {isMuted ? "Unmute" : "Mute"}
                </Button>
                <Button onClick={handleSimulateCall} disabled={isCallActive || isPlayingAudio} className="gap-2"> <Phone className="w-4 h-4" /> Simulate Call </Button>
              </>
            )}
          </div>
          {isPlayingAudio && (
            <div className="flex items-center gap-2 text-sm text-blue-600">
              <Volume2 className="w-4 h-4 animate-pulse" />
              <span>Playing audio response...</span>
            </div>
          )}
          {participants.length > 0 && (
            <div className="text-sm">
              <p className="font-medium mb-2">Active Participants: {participants.length}</p>
              <div className="space-y-1">
                {participants.map((p) => (
                  <p key={p.identity} className="text-xs text-muted-foreground"> • {p.identity}</p>
                ))}
              </div>
            </div>
          )}
        </div>
      </Card>
      {agentResponse && (
        <Card className="p-4 bg-muted">
          <div className="flex gap-3">
            {requestSent ? (
              <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
            ) : (
              <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
            )}
            <div className="flex-1">
              <p className="text-sm">{agentResponse}</p>
              {requestSent && (
                <Badge className="mt-2 bg-yellow-100 text-yellow-800">Help Request Sent to Supervisor</Badge>
              )}
            </div>
          </div>
        </Card>
      )}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h3 className="font-semibold text-sm mb-2">LiveKit Setup Required</h3>
        <p className="text-xs text-muted-foreground mb-3"> To use this component, add the following environment variables in your Vercel project:</p>
        <ul className="text-xs space-y-1 font-mono bg-white p-2 rounded border">
          <li>LIVEKIT_API_KEY=your_api_key</li>
          <li>LIVEKIT_API_SECRET=your_api_secret</li>
          <li>NEXT_PUBLIC_LIVEKIT_URL=wss://your-livekit-server.com</li>
        </ul>
        <p className="text-xs text-muted-foreground mt-3"> The API secret is kept secure on the server and never exposed to the client.</p>
      </div>
    </div>
  )
}
