export interface HelpRequest {
  id: string
  customerQuestion: string
  status: "pending" | "resolved" | "unresolved"
  createdAt: string
  supervisorAnswer?: string
  resolvedAt?: string
}
export interface CreateHelpRequestInput {
  customerQuestion: string
  status: "pending"
  createdAt: string
}
export interface UpdateHelpRequestInput {
  status?: "pending" | "resolved" | "unresolved"
  supervisorAnswer?: string
  resolvedAt?: string
}
