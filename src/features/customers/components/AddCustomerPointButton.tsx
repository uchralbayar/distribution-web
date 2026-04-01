import AddCustomerPointForm from "./forms/AddCustomerPointForm"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Edit, Loader2, MapPin, Plus } from "lucide-react"
import React, { useState } from "react"

interface IProps {
  customerId: string
  onCustomerPointAdded: () => void
}

const AddCustomerPointButton: React.FC<IProps> = ({ customerId, onCustomerPointAdded }) => {
  const [open, setOpen] = useState<boolean>(false)
  const [isAdding, setIsAdding] = useState<boolean>(false)

  return (
    <>
      {isAdding ? (
        <div className="flex items-center gap-2 hover:text-blue-600">
          <Loader2 className="h-5 w-5 animate-spin" />
          <span>Нэмэх</span>
        </div>
      ) : (
        <div
          className="flex cursor-pointer items-center gap-2 hover:text-blue-600"
          onClick={() => setOpen(true)}
        >
          <Plus className="h-5 w-5" />
          <span>Нэмэх</span>
        </div>
      )}
      <Sheet open={open} onOpenChange={(value) => setOpen(value)}>
        <SheetContent className="min-w-[400px] sm:min-w-[540px]">
          <SheetHeader>
            <SheetTitle>Харилцагч дээр байршил нэмэх</SheetTitle>
            <SheetDescription>
              Энд харилцагч дээр байршил нэмж оруулна уу. Дуусаад хадгалах дээр дарна уу.
            </SheetDescription>
          </SheetHeader>
          <AddCustomerPointForm
            customerId={customerId}
            onAdding={(value) => setIsAdding(value)}
            onCustomerPointAdded={() => {
              setOpen(false)
              onCustomerPointAdded()
            }}
          />
          <SheetFooter>
            <Button type="submit" form="AddCustomerPointForm" disabled={isAdding}>
              {isAdding && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Хадгалах
            </Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </>
  )
}

export default AddCustomerPointButton
