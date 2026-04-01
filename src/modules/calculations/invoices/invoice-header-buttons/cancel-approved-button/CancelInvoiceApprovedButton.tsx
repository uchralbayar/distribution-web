import useCancelInvoiceApproved from "./useCancelInvoiceApproved"
import ErrorToast from "@/components/error-toast"
import { Button } from "@/components/ui/button"
import { toast } from "@/components/ui/use-toast"
import { Loader2, Save, X } from "lucide-react"
import React from "react"

interface IProps {
  invoiceId: string
  disabled?: boolean | undefined
  onInvoiceChanged: () => void
}

const CancelInvoiceApprovedButton: React.FC<IProps> = ({ invoiceId, disabled, onInvoiceChanged }) => {
  const { isPending: isLoading, mutateAsync } = useCancelInvoiceApproved(invoiceId)

  const handleSubmit = async () => {
    try {
      await mutateAsync()

      toast({
        title: "Амжилттай",
        description: "Амжилттай хадгаллаа",
      })

      onInvoiceChanged()
    } catch (error) {
      ErrorToast(error)
    }
  }

  return (
    <Button
      onClick={handleSubmit}
      disabled={disabled || isLoading}
      variant={"outline"}
      className="hover:text-danger-foreground"
    >
      {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <X className="mr-2 h-4 w-4" />}
      <p className="flex flex-col">
        <span className="text-xs opacity-50">Баталсан нэхэмжлэхийг</span>
        Цуцлах
      </p>
    </Button>
  )
}

export default CancelInvoiceApprovedButton
