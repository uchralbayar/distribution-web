import { useDifferenceToApproved, useDifferenceToCancelled } from "./useDifferenceToResolved"
import ErrorToast from "@/components/error-toast"
import { Button } from "@/components/ui/button"
import { toast } from "@/components/ui/use-toast"
import wait from "@/lib/wait"
import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react"

interface IProps {
  movementId: string
  onChanged: () => void
}

export default function ApproveOrRefuseButton({ movementId, onChanged }: Readonly<IProps>) {
  const { isLoading: isApproveLoading, mutateAsync: mutateApprove } = useDifferenceToApproved(movementId)
  const { isLoading: isCancelLoading, mutateAsync: mutateCancel } = useDifferenceToCancelled(movementId)

  const handleSubmit = async (approve: boolean) => {
    try {
      if (approve) await mutateApprove()
      else await mutateCancel()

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
    <>
      <Button onClick={() => handleSubmit(true)} disabled={isApproveLoading || isCancelLoading}>
        {isApproveLoading ? (
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
        ) : (
          <CheckCircle2 className="mr-2 h-4 w-4" />
        )}
        Зөвшөөрөх
      </Button>
      <Button
        onClick={() => handleSubmit(false)}
        variant="destructive"
        disabled={isApproveLoading || isCancelLoading}
      >
        {isCancelLoading ? (
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
        ) : (
          <AlertCircle className="mr-2 h-4 w-4" />
        )}
        Цуцлах
      </Button>
    </>
  )
}
