import useToInvoiceApproved from "./useInvoiceApproved"
import ErrorToast from "@/components/error-toast"
import { Button } from "@/components/ui/button"
import { toast } from "@/components/ui/use-toast"
import { CheckCheck, Loader2 } from "lucide-react"
import React from "react"

interface IProps {
  invoiceId: string
  disabled?: boolean | undefined
  onInvoiceChanged: () => void
}

const InvoiceApprovedButton: React.FC<IProps> = ({ invoiceId, disabled, onInvoiceChanged }) => {
  const { isPending: isLoading, mutateAsync } = useToInvoiceApproved(invoiceId)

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
    <Button onClick={handleSubmit} disabled={disabled || isLoading}>
      {isLoading ? (
        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
      ) : (
        <CheckCheck className="mr-2 h-4 w-4" />
      )}
      Нэхэмжлэх батлах
    </Button>
  )
}

export default InvoiceApprovedButton
