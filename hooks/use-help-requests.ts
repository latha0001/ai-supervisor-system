"use client"

import { useState, useCallback, useEffect } from "react"
import type { HelpRequest, CreateHelpRequestInput, UpdateHelpRequestInput } from "@/lib/types"

const STORAGE_KEY = "help_requests"
export function useHelpRequests() {
  const [requests, setRequests] = useState<HelpRequest[]>([])
  const [isLoading, setIsLoading] = useState(true)
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      try {
        setRequests(JSON.parse(stored))
      } catch (e) {
        console.error("Failed to parse stored requests:", e)
      }
    }
    setIsLoading(false)
  }, [])
  useEffect(() => {
    if (!isLoading) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(requests))
    }
  }, [requests, isLoading])
  const createHelpRequest = useCallback((input: CreateHelpRequestInput) => {
    const newRequest: HelpRequest = {
      id: `req_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      customerQuestion: input.customerQuestion,
      status: "pending",
      createdAt: input.createdAt,
      supervisorAnswer: undefined,
      resolvedAt: undefined,
    }
    setRequests((prev) => [newRequest, ...prev])
    return newRequest
  }, [])
  const updateRequest = useCallback((id: string, updates: UpdateHelpRequestInput) => {
    setRequests((prev) => prev.map((req) => (req.id === id ? { ...req, ...updates } : req)))
  }, [])
  return { requests, isLoading, createHelpRequest, updateRequest, }
}
