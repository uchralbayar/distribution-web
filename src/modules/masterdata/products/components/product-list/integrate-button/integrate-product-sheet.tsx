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

const IntegrateProductSheet: React.FC<IProps> = ({ open, isIntegrating, setOpen, onSubmit }) => {
  const [sku, setSku] = useState("")
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent side="right">
        <SheetHeader>
          <SheetTitle>Бараа интеграци хийх</SheetTitle>
          <SheetDescription>
            Бараа, бүтээгдэхүүн байршиж буй үндсэн системээс барааны мэдэээллийг интеграци хийнэ.
          </SheetDescription>
        </SheetHeader>
        <div className="my-8 space-y-2">
          <Label className="col-span-3">Барааны код</Label>
          <Input value={sku} onChange={(e) => setSku(e.target.value)} disabled={isIntegrating} />
        </div>

        <SheetFooter>
          <Button onClick={() => onSubmit(sku)} disabled={isIntegrating}>
            {isIntegrating && <Loader2Icon className="mr-2 h-4 w-4 animate-spin" />}Интеграци хийх
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}

export default IntegrateProductSheet
