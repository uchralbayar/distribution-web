export type MessageResponse = {
  id: string
  occurredOn: string
  type: string
  content: string
  processingOn: string | null
  processedOn: string | null
  error: string | null
}
