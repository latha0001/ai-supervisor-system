"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { AlertCircle, CheckCircle } from "lucide-react"
import { useHelpRequests } from "@/hooks/use-help-requests"
import type { HelpRequest } from "@/lib/types"

export function SupervisorDashboard() {
  const { requests, updateRequest } = useHelpRequests()
  const [selectedRequest, setSelectedRequest] = useState<HelpRequest | null>(null)
  const [supervisorAnswer, setSupervisorAnswer] = useState("")
  const [submitting, setSubmitting] = useState(false)
  const pendingRequests = requests.filter((r) => r.status === "pending")
  const resolvedRequests = requests.filter((r) => r.status === "resolved")
  const handleSubmitAnswer = async () => {
    if (!selectedRequest || !supervisorAnswer.trim()) return
    setSubmitting(true)
    await new Promise((resolve) => setTimeout(resolve, 500))
    await updateRequest(selectedRequest.id, {
      status: "resolved",
      supervisorAnswer: supervisorAnswer,
      resolvedAt: new Date().toISOString(),
    })
    console.log(`[Supervisor Response] Texting customer: "${supervisorAnswer}"`)
    console.log(`[Knowledge Base] Learned: "${selectedRequest.customerQuestion}" → "${supervisorAnswer}"`)
    setSupervisorAnswer("")
    setSelectedRequest(null)
    setSubmitting(false)
  }
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-1">
        <h3 className="font-semibold mb-4 flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-yellow-600" /> Pending Requests ({pendingRequests.length})
        </h3>
        <div className="space-y-2">
          {pendingRequests.length === 0 ? (
            <p className="text-sm text-muted-foreground">No pending requests</p>
          ) : (
            pendingRequests.map((request) => (
              <Card
                key={request.id}
                className={`p-3 cursor-pointer transition-colors ${
                  selectedRequest?.id === request.id ? "bg-blue-50 border-blue-300" : "hover:bg-muted"
                }`} onClick={() => setSelectedRequest(request)}>
                <p className="text-sm font-medium line-clamp-2">{request.customerQuestion}</p>
                <p className="text-xs text-muted-foreground mt-1">{new Date(request.createdAt).toLocaleTimeString()}</p>
              </Card>
            ))
          )}
        </div>
      </div>
      <div className="lg:col-span-2">
        {selectedRequest ? (
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium">Customer Question</label>
              <Card className="p-3 mt-2 bg-muted">
                <p className="text-sm">{selectedRequest.customerQuestion}</p>
              </Card>
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">Your Answer</label>
              <Textarea
                placeholder="Provide the answer to help the customer and update the AI's knowledge base..."
                value={supervisorAnswer}
                onChange={(e) => setSupervisorAnswer(e.target.value)}
                disabled={submitting} className="min-h-24"/>
            </div>
            <Button onClick={handleSubmitAnswer} disabled={submitting || !supervisorAnswer.trim()} className="w-full">
              {submitting ? "Submitting..." : "Submit Answer & Update Knowledge Base"}
            </Button>
          </div>
        ) : (
          <div className="flex items-center justify-center h-64 text-muted-foreground">
            <p>Select a pending request to respond</p>
          </div>
        )}
      </div>
      <div className="lg:col-span-3 mt-6">
        <h3 className="font-semibold mb-4 flex items-center gap-2">
          <CheckCircle className="w-4 h-4 text-green-600" /> Resolved Requests ({resolvedRequests.length})
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {resolvedRequests.length === 0 ? (
            <p className="text-sm text-muted-foreground">No resolved requests yet</p>
          ) : (
            resolvedRequests.map((request) => (
              <Card key={request.id} className="p-4">
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm font-medium line-clamp-2">{request.customerQuestion}</p>
                    <Badge className="bg-green-100 text-green-800 flex-shrink-0">Resolved</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{request.supervisorAnswer}</p>
                  <p className="text-xs text-muted-foreground">{new Date(request.resolvedAt!).toLocaleString()}</p>
                </div>
              </Card>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
