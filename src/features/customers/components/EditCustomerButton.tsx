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
import EditCustomerForm from "@/features/customers/components/forms/EditCustomerForm"
import { Edit, Loader2 } from "lucide-react"
import React, { useState } from "react"

interface IProps {
  customerId: string
  onCustomerUpdated: () => void
}

const EditCustomerButton: React.FC<IProps> = ({ customerId, onCustomerUpdated }) => {
  const [open, setOpen] = useState<boolean>(false)
  const [isUpdating, setIsUpdating] = useState<boolean>(false)

  return (
    <>
      {isUpdating ? (
        <Loader2 className="h-5 w-5 animate-spin hover:text-orange-400" />
      ) : (
        <Edit className="h-5 w-5 cursor-pointer hover:text-orange-400" onClick={() => setOpen(true)} />
      )}
      <Sheet open={open} onOpenChange={(value) => setOpen(value)}>
        <SheetContent className="min-w-[400px] sm:min-w-[540px]">
          <SheetHeader>
            <SheetTitle>Харилцагч засварлах</SheetTitle>
            <SheetDescription>
              Энд харилцагчийн мэдээлэлд өөрчлөлт оруулна уу. Дуусаад хадгалах дээр дарна уу.
            </SheetDescription>
          </SheetHeader>
          <EditCustomerForm
            customerId={customerId}
            onUpdating={(value) => setIsUpdating(value)}
            onCustomerUpdated={() => {
              setOpen(false)
              onCustomerUpdated()
            }}
          />
          <SheetFooter>
            <Button type="submit" form="EditCustomerForm" disabled={isUpdating}>
              {isUpdating && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Хадгалах
            </Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </>
  )
}

export default EditCustomerButton
