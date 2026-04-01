import useInvoiceReturn from "./useInvoiceReturn"
import ErrorToast from "@/components/error-toast"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { toast } from "@/components/ui/use-toast"
import { CheckCheck, Loader2 } from "lucide-react"
import React, { useState } from "react"

interface IProps {
  invoiceId: string
  disabled?: boolean | undefined
  onInvoiceChanged: () => void
}

const InvoiceReturnButton: React.FC<IProps> = ({ invoiceId, disabled, onInvoiceChanged }) => {
  const { isPending: isLoading, mutateAsync } = useInvoiceReturn(invoiceId)
  const [open, setOpen] = useState<boolean>(false)
  const [reason, setReason] = useState("")

  const handleSubmit = async () => {
    try {
      await mutateAsync(reason)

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
    <>
      <Button onClick={() => setOpen(true)} disabled={disabled || isLoading}>
        {isLoading ? (
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
        ) : (
          <CheckCheck className="mr-2 h-4 w-4" />
        )}
        Нэхэмжлэх буцаах
      </Button>
      <Dialog open={open} onOpenChange={(value) => setOpen(value)}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Шалтгаан оруулах</DialogTitle>
            <DialogDescription>
              Энд нэхэмжлэх буцаах шалтгаан нэмж оруулна уу. Дуусаад хадгалах дээр дарна уу.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="name" className="text-right">
                Шалтгаан
              </Label>
              <Input
                id="reason"
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                className="col-span-3"
              />
            </div>
          </div>
          <DialogFooter>
            <Button onClick={handleSubmit} disabled={isLoading}>
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Хадгалах
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}

export default InvoiceReturnButton
