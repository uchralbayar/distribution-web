import { useResendAdjustOutcome } from "./useResendAdjustOutcome"
import ErrorToast from "@/components/error-toast"
import { Button } from "@/components/ui/button"
import { toast } from "@/components/ui/use-toast"
import wait from "@/lib/wait"
import { Loader2, RefreshCcwIcon } from "lucide-react"
import React from "react"

interface IProps {
  movementId: string
  onDataChanged: () => void
}

export const ResendAdjustOutcomeButton: React.FC<IProps> = ({ movementId, onDataChanged }) => {
  const { isPending, mutateAsync } = useResendAdjustOutcome(movementId)

  async function onSubmit() {
    try {
      await mutateAsync()

      toast({
        title: "Амжилттай",
        description: "Хүсэлт амжилттай хүлээн авлаа",
      })

      await wait(3000)

      onDataChanged()
    } catch (error) {
      ErrorToast(error)
    }
  }

  return (
    <>
      {isPending ? (
        <Loader2 className=" mr-1 h-4 w-4 animate-spin" />
      ) : (
        <RefreshCcwIcon className={"mr-1 h-4 w-4 cursor-pointer"} onClick={onSubmit} />
      )}
    </>
  )
}
