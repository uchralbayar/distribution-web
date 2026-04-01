import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { Loader2Icon } from "lucide-react"
import { useState } from "react"

interface IProps {
  open: boolean
  isIntegrating: boolean
  setOpen: (value: boolean) => void
  onSubmit: (sku: string) => void
}

const IntegrateBarcodeSheet: React.FC<IProps> = ({ open, isIntegrating, setOpen, onSubmit }) => {
  const [code, setCode] = useState("")
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent side="right">
        <SheetHeader>
          <SheetTitle>Баркод интеграци хийх</SheetTitle>
          <SheetDescription>
            Баркод байршиж буй үндсэн системээс баркодын мэдэээллийг интеграци хийнэ.
          </SheetDescription>
        </SheetHeader>
        <div className="my-8 space-y-2">
          <Label className="col-span-3">Баркод</Label>
          <Input value={code} onChange={(e) => setCode(e.target.value)} disabled={isIntegrating} />
        </div>
        <SheetFooter>
          <Button onClick={() => onSubmit(code)} disabled={isIntegrating}>
            {isIntegrating && <Loader2Icon className="mr-2 h-4 w-4 animate-spin" />}Интеграци хийх
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}

export default IntegrateBarcodeSheet
