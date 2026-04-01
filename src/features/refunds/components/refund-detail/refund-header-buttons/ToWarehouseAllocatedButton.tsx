import ErrorToast from "@/components/error-toast"
import { Button } from "@/components/ui/button"
import { toast } from "@/components/ui/use-toast"
import useToWarehouseAllocated from "@/features/refunds/hooks/useToWarehouseAllocated"
import { CheckCheck, Loader2 } from "lucide-react"
import React from "react"

interface IProps {
  refundId: string
  disabled?: boolean | undefined
  onRefundChanged: () => void
}

const ToWarehouseAllocatedButton: React.FC<IProps> = ({ refundId, disabled, onRefundChanged }) => {
  const { isPending: isLoading, mutateAsync } = useToWarehouseAllocated(refundId)

  const handleSubmit = async () => {
    try {
      await mutateAsync()

      toast({
        title: "Амжилттай",
        description: "Амжилттай хадгаллаа",
      })

      onRefundChanged()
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
      Агуулах тохируулсан
    </Button>
  )
}

export default ToWarehouseAllocatedButton
