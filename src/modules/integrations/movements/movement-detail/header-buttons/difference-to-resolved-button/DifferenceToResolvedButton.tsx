import { useDifferenceToResolved } from "./useDifferenceToResolved"
import ErrorToast from "@/components/error-toast"
import { Button } from "@/components/ui/button"
import { toast } from "@/components/ui/use-toast"
import wait from "@/lib/wait"
import { CheckCheck, Loader2 } from "lucide-react"
import React from "react"

interface IProps {
  movementId: string
  disabled?: boolean | undefined
  onChanged: () => void
}

export const DifferenceToResolvedButton: React.FC<IProps> = ({ movementId, disabled, onChanged }) => {
  const { isPending: isLoading, mutateAsync } = useDifferenceToResolved(movementId)

  const handleSubmit = async () => {
    try {
      await mutateAsync()

      toast({
        title: "Амжилттай",
        description: "Хүсэлт амжилттай хүлээн авлаа",
      })

      await wait(3000)

      onChanged()
    } catch (error) {
      ErrorToast(error)
    }
  }

  return (
    <Button onClick={handleSubmit} disabled={disabled || isLoading}>
      {isLoading ? (
        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
      ) : (
        <CheckCheck className="mr-2 h-4 w-4" />
      )}
      Зөрүүг шийдвэрлэсэн
    </Button>
  )
}
