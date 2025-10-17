"use client"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { AgentSimulator } from "@/components/agent-simulator"
import { SupervisorDashboard } from "@/components/supervisor-dashboard"
import { KnowledgeBase } from "@/components/knowledge-base"
import { LiveKitAgent } from "@/components/livekit-agent"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function Home() {
  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8 flex justify-between items-start">
          <div>
            <h1 className="text-4xl font-bold mb-2">AI Supervisor System</h1>
            <p className="text-muted-foreground">Human-in-the-loop AI agent for salon customer support</p>
          </div>
          <Link href="/setup">
            <Button variant="outline">Configure LiveKit</Button>
          </Link>
        </div>
        <Tabs defaultValue="livekit" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="livekit">LiveKit Voice Agent</TabsTrigger>
            <TabsTrigger value="agent">AI Agent</TabsTrigger>
            <TabsTrigger value="supervisor">Supervisor Dashboard</TabsTrigger>
            <TabsTrigger value="knowledge">Knowledge Base</TabsTrigger>
          </TabsList>
          <TabsContent value="livekit" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>LiveKit Voice Agent</CardTitle>
                <CardDescription>Real-time voice communication with AI agent powered by LiveKit</CardDescription>
              </CardHeader>
              <CardContent>
                <LiveKitAgent />
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="agent" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>AI Agent Simulator</CardTitle>
                <CardDescription>Simulates incoming customer calls and AI responses</CardDescription>
              </CardHeader>
              <CardContent>
                <AgentSimulator />
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="supervisor" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Supervisor Dashboard</CardTitle>
                <CardDescription>View and respond to pending help requests</CardDescription>
              </CardHeader>
              <CardContent>
                <SupervisorDashboard />
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="knowledge" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Learned Answers</CardTitle>
                <CardDescription>Knowledge base of answers learned from supervisor responses</CardDescription>
              </CardHeader>
              <CardContent>
                <KnowledgeBase />
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}