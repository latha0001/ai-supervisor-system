"use client"

import { useHelpRequests } from "@/hooks/use-help-requests"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { BookOpen } from "lucide-react"

export function KnowledgeBase() {
  const { requests } = useHelpRequests()
  const learnedAnswers = requests.filter((r) => r.status === "resolved" && r.supervisorAnswer)
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-4">
        <BookOpen className="w-5 h-5" />
        <h3 className="font-semibold">Learned Answers ({learnedAnswers.length})</h3>
      </div>
      {learnedAnswers.length === 0 ? (
        <Card className="p-6 text-center text-muted-foreground">
          <p>No learned answers yet. Resolve help requests to build the knowledge base.</p>
        </Card>
      ) : (
        <div className="grid gap-4">
          {learnedAnswers.map((request, idx) => (
            <Card key={request.id} className="p-4">
              <div className="space-y-3">
                <div>
                  <Badge className="mb-2 bg-blue-100 text-blue-800">Q{idx + 1}</Badge>
                  <p className="font-medium text-sm">{request.customerQuestion}</p>
                </div>
                <div className="bg-muted p-3 rounded">
                  <p className="text-sm text-muted-foreground mb-1">Answer:</p>
                  <p className="text-sm">{request.supervisorAnswer}</p>
                </div>
                <p className="text-xs text-muted-foreground">Learned on {new Date(request.resolvedAt!).toLocaleString()}</p>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
