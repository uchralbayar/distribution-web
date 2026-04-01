import MessageDialog from "./message-dialog"
import useSendMessage from "./useSendMessage"
import ErrorToast from "@/components/error-toast"
import { Button } from "@/components/ui/button"
import { toast } from "@/components/ui/use-toast"
import { Loader2, MessagesSquare } from "lucide-react"
import React, { useState } from "react"

interface IProps {
  deliveryId: string
  phones: string[]
  onItemUpdated: () => void
}

const MessageButton: React.FC<IProps> = ({ deliveryId, phones, onItemUpdated }) => {
  const [open, setOpen] = useState<boolean>(false)
  const { isPending, mutateAsync } = useSendMessage(deliveryId)

  async function onSubmit(phone: string) {
    try {
      await mutateAsync(phone)

      toast({
        title: "Амжилттай",
        description: "Амжилттай хадгаллаа",
      })

      onItemUpdated()
    } catch (error) {
      ErrorToast(error)
    }
  }

  return (
    <>
      <Button onClick={() => setOpen(true)} disabled={isPending}>
        {isPending ? (
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
        ) : (
          <MessagesSquare className="mr-2 h-4 w-4" />
        )}
        Мессеж илгээх
      </Button>
      <MessageDialog open={open} isPending={false} phones={phones} setOpen={setOpen} onSubmit={onSubmit} />
    </>
  )
}

export default MessageButton
