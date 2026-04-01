import useSendMessageDelivery from "./useSendMessageDelivery"
import ErrorToast from "@/components/error-toast"
import { Button } from "@/components/ui/button"
import { toast } from "@/components/ui/use-toast"
import { MessagesSquare } from "lucide-react"
import { Loader2 } from "lucide-react"
import React from "react"

interface IProps {
  deliveryId: string
  disabled?: boolean | undefined
  onDeliveryChanged: () => void
}

const SendMessageDeliveryButton: React.FC<IProps> = ({ deliveryId, disabled, onDeliveryChanged }) => {
  const { isPending: isLoading, mutateAsync } = useSendMessageDelivery(deliveryId)

  const handleSubmit = async () => {
    try {
      await mutateAsync()

      toast({
        title: "Амжилттай",
        description: "Амжилттай хадгаллаа",
      })

      onDeliveryChanged()
    } catch (error) {
      ErrorToast(error)
    }
  }

  return (
    <Button onClick={handleSubmit} disabled={disabled || isLoading}>
      {isLoading ? (
        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
      ) : (
        <MessagesSquare className="mr-2 h-4 w-4" />
      )}
      Мессеж илгээх
    </Button>
  )
}

export default SendMessageDeliveryButton
