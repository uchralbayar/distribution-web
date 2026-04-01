import { useReprocessInboxMessage } from "../../data/use-cases/mutations/useReprocessInboxMessage"
import { useReprocessOutboxMessage } from "../../data/use-cases/mutations/useReprocessOutboxMessage"
import ErrorToast from "@/components/error-toast"
import { toast } from "@/components/ui/use-toast"

export function useReprocessMessageAction(
  id: string,
  module: number,
  isInbox: boolean,
  onSuccess?: () => void
) {
  const inbox = useReprocessInboxMessage(id, module)
  const outbox = useReprocessOutboxMessage(id, module)

  async function handleSubmit() {
    try {
      if (isInbox) {
        await inbox.mutateAsync()
      } else {
        await outbox.mutateAsync()
      }
      onSuccess?.()
      toast({ title: "Амжилттай", description: "Амжилттай дахин ажлууллаа." })
    } catch (error) {
      ErrorToast(error)
    }
  }

  return { isPending: inbox.isPending || outbox.isPending, handleSubmit }
}
