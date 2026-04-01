import useCancelWarehouseAllocated from "../../../hooks/useCancelWarehouseAllocated"
import ErrorToast from "@/components/error-toast"
import { Button } from "@/components/ui/button"
import { toast } from "@/components/ui/use-toast"
import { Loader2, Save, X } from "lucide-react"
import React from "react"

interface IProps {
  refundId: string
  disabled?: boolean | undefined
  onRefundChanged: () => void
}

const CancelWarehouseAllocatedButton: React.FC<IProps> = ({ refundId, disabled, onRefundChanged }) => {
  const { isPending: isLoading, mutateAsync } = useCancelWarehouseAllocated(refundId)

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
      {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <X className="mr-2 h-4 w-4" />}
      <p className="flex flex-col">
        <span className="text-xs opacity-50">Агуулах хуваарилсан</span>
        Цуцлах
      </p>
    </Button>
  )
}

export default CancelWarehouseAllocatedButton
