"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { AlertCircle, Phone, CheckCircle, Mic, Volume2, Square } from "lucide-react"
import { useHelpRequests } from "@/hooks/use-help-requests"

const SALON_KNOWLEDGE = {
  hours: "We are open Monday to Friday 9am-6pm, Saturday 10am-4pm, closed Sundays",
  pricing: "Haircuts are $45, color services start at $75, and styling is $30",
  services: "We offer haircuts, coloring, styling, treatments, and consultations",
  location: "We are located at 123 Main Street, downtown area with free parking",
  booking: "You can book appointments online or call us directly",
}
type SalonTopic = keyof typeof SALON_KNOWLEDGE
export function AgentSimulator() {
  const [customerQuestion, setCustomerQuestion] = useState("")
  const [callActive, setCallActive] = useState(false)
  const [agentResponse, setAgentResponse] = useState("")
  const [requestSent, setRequestSent] = useState(false)
  const [isListening, setIsListening] = useState(false)
  const [isSpeaking, setIsSpeaking] = useState(false)
  const recognitionRef = useRef<any>(null)
  const { createHelpRequest } = useHelpRequests()
  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || (window as any).webkitSpeechRecognition
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition()
      recognitionRef.current.continuous = false
      recognitionRef.current.interimResults = false
      recognitionRef.current.lang = "en-US"
      recognitionRef.current.onstart = () => setIsListening(true)
      recognitionRef.current.onend = () => setIsListening(false)
      recognitionRef.current.onresult = (event: any) => {
        const transcript = Array.from(event.results)
          .map((result: any) => result[0].transcript)
          .join("")
        setCustomerQuestion(transcript)
      }
      recognitionRef.current.onerror = (event: any) => {
        console.error("[v0] Speech recognition error:", event.error)
      }
    }
  }, [])
  const handleStartListening = () => {
    if (recognitionRef.current) {
      recognitionRef.current.start()
    }
  }
  const handleStopListening = () => {
    if (recognitionRef.current) {
      recognitionRef.current.abort()
      setIsListening(false)
    }
  }
  const speakResponse = (text: string) => {
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.rate = 1
    utterance.pitch = 1
    utterance.volume = 1
    utterance.onstart = () => setIsSpeaking(true)
    utterance.onend = () => setIsSpeaking(false)
    utterance.onerror = () => setIsSpeaking(false)
    window.speechSynthesis.speak(utterance)
  }
  const handleSimulateCall = async () => {
    if (!customerQuestion.trim()) return
    setCallActive(true)
    setAgentResponse("")
    setRequestSent(false)
    await new Promise((resolve) => setTimeout(resolve, 1000))
    const topic = Object.keys(SALON_KNOWLEDGE).find((key) => customerQuestion.toLowerCase().includes(key)) as
      | SalonTopic
      | undefined
    let response = ""
    if (topic) {
      response = SALON_KNOWLEDGE[topic]
      setAgentResponse(`✓ AI Response: ${response}`)
    } else {
      response = "I don't have that information. Let me check with my supervisor and get back to you."
      setAgentResponse(response)
      await createHelpRequest({
        customerQuestion,
        status: "pending",
        createdAt: new Date().toISOString(),
      })
      setRequestSent(true)
      console.log("[AI Agent] Help request created for question:", customerQuestion)
    }
    speakResponse(response)
    setCallActive(false)
  }
  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-2">Customer Question (Voice or Text)</label>
          <div className="flex gap-2 flex-wrap">
            <Input
              placeholder="e.g., What are your hours? Do you offer nail services?"
              value={customerQuestion}
              onChange={(e) => setCustomerQuestion(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleSimulateCall()}
              disabled={callActive || isListening}
              className="flex-1 min-w-[200px]"/>
            {isListening ? (
              <Button onClick={handleStopListening} variant="destructive" className="gap-2">
                <Square className="w-4 h-4" />Stop Recording</Button>
            ) : (
              <Button onClick={handleStartListening} variant="outline" className="gap-2 bg-transparent" disabled={callActive}>
                <Mic className="w-4 h-4" /> Record Voice
              </Button>
            )}
            <Button onClick={handleSimulateCall} disabled={callActive || !customerQuestion.trim()} className="gap-2">
              <Phone className="w-4 h-4" />
              Send Call
            </Button>
          </div>
          <p className="text-xs text-muted-foreground mt-2"> Click "Record Voice" to ask a question using your microphone, or type your question directly.</p>
        </div>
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
              <Button
                onClick={() =>
                  speakResponse(
                    agentResponse
                      .replace("✓ AI Response: ", "")
                      .replace(
                        /^I don't have.*/,
                        "I don't have that information. Let me check with my supervisor and get back to you.",
                      ),
                  )
                }  variant="ghost"  size="sm"  disabled={isSpeaking} className="gap-2">
                <Volume2 className="w-4 h-4" />
                {isSpeaking ? "Speaking..." : "Replay"}
              </Button>
            </div>
          </Card>
        )}
      </div>
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h3 className="font-semibold text-sm mb-2">AI Agent Knowledge Base</h3>
        <div className="grid grid-cols-2 gap-2 text-sm">
          {Object.entries(SALON_KNOWLEDGE).map(([key, value]) => (
            <div key={key} className="text-xs">
              <span className="font-medium capitalize">{key}:</span> {value}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
