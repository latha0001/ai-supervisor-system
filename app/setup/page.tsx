"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import Link from "next/link"

export default function SetupPage() {
  const [apiKey, setApiKey] = useState("")
  const [apiSecret, setApiSecret] = useState("")
  const [liveKitUrl, setLiveKitUrl] = useState("")
  const [saved, setSaved] = useState(false)
  const [loading, setLoading] = useState(false)
  const handleSave = async () => {
    if (!apiKey || !apiSecret || !liveKitUrl) {
      alert("Please fill in all fields")
      return
    }
    setLoading(true)
    try {
      const response = await fetch("/api/setup-env", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          apiKey,
          apiSecret,
          liveKitUrl,
        }),
      })
      if (!response.ok) {
        throw new Error("Failed to save configuration")
      }
      localStorage.setItem("NEXT_PUBLIC_LIVEKIT_URL", liveKitUrl)
      setSaved(true)
      setTimeout(() => {
        window.location.href = "/"
      }, 2000)
    } catch (err) {
      console.error("Setup error:", err)
      alert("Failed to save configuration. Please try again.")
    } finally {
      setLoading(false)
    }
  }
  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-md mx-auto">
        <Card>
          <CardHeader>
            <CardTitle>LiveKit Configuration</CardTitle>
            <CardDescription>Enter your LiveKit credentials to get started</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {saved && (
              <Alert className="bg-green-50 border-green-200">
                <AlertDescription className="text-green-800">Configuration saved! Redirecting...</AlertDescription>
              </Alert>
            )}
            <div className="space-y-2">
              <label className="text-sm font-medium">LiveKit URL</label>
              <Input
                placeholder="wss://your-livekit-instance.livekit.cloud"
                value={liveKitUrl}
                onChange={(e) => setLiveKitUrl(e.target.value)}
                disabled={loading}
              />
              <p className="text-xs text-muted-foreground">Example: wss://my-saloon-demo-uzv4e2v5.livekit.cloud</p>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">API Key</label>
              <Input
                placeholder="Your full API key"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                type="password"
                disabled={loading}
              />
              <p className="text-xs text-muted-foreground">Get this from your LiveKit dashboard</p>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">API Secret</label>
              <Input
                placeholder="Your API secret"
                value={apiSecret}
                onChange={(e) => setApiSecret(e.target.value)}
                type="password"
                disabled={loading}
              />
              <p className="text-xs text-muted-foreground">Keep this secret and never share it</p>
            </div>
            <Button onClick={handleSave} className="w-full" disabled={loading}>
              {loading ? "Saving..." : "Save Configuration"}
            </Button>
            <Link href="/">
              <Button variant="outline" className="w-full bg-transparent" disabled={loading}>
                Skip for Now
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
