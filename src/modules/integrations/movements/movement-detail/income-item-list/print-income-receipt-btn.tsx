import PrintIncomeReceiptContent from "./print-income-receipt-content"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { MovementDetailResponse } from "@/modules/integrations/movements/movement-detail/movement-detail-schema"
import { PrinterIcon } from "lucide-react"
import { useState } from "react"

interface IProps {
  data: MovementDetailResponse
}

export default function PrintIncomeReceiptBtn({ data }: Readonly<IProps>) {
  const [open, setOpen] = useState(false)
  const [withBarCode, setWithBarCode] = useState(false)

  const handlePrint = () => {
    document.body.classList.add("receipt-printing")

    const cleanup = () => {
      document.body.classList.remove("receipt-printing")
    }

    window.addEventListener("afterprint", cleanup, { once: true })
    window.print()
  }

  const handleSelectReceiptType = (isWithBarCode: boolean) => {
    setWithBarCode(isWithBarCode)
    setOpen(true)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="secondary" className="gap-2 font-medium">
            <PrinterIcon className="h-4 w-4" />
            Орлогын баримт хэвлэх
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem onSelect={() => handleSelectReceiptType(true)}>Баркодтой</DropdownMenuItem>
          <DropdownMenuItem onSelect={() => handleSelectReceiptType(false)}>Баркодгүй</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <DialogContent className="max-h-[90vh] max-w-5xl overflow-y-auto p-6 sm:p-8">
        <DialogTitle>Орлогын баримт хэвлэх</DialogTitle>
        <PrintIncomeReceiptContent withBarCode={withBarCode} data={data} />
        <div className="no-print mt-4 flex justify-end gap-2">
          <Button variant="secondary" onClick={() => setOpen(false)}>
            Хаах
          </Button>
          <Button onClick={handlePrint}>Хэвлэх</Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
