import { AddProductItemRequest } from "./add-product-item-form-schema"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { Loader2Icon } from "lucide-react"
import AddProductItemForm from "./add-product-item-form"

interface IProps {
  open: boolean
  isPending: boolean
  setOpen: (value: boolean) => void
  onSubmit: (request: AddProductItemRequest) => void
}

const AddProductItemSheet: React.FC<IProps> = ({ open, isPending, setOpen, onSubmit }) => {
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent side="right">
        <SheetHeader>
          <SheetTitle>Шинэ баркод бүртгэх</SheetTitle>
          <SheetDescription>
            Энд шинэ баркодын мэдээлэл оруулна уу. Дуусаад хадгалах дээр дарна уу.
          </SheetDescription>
        </SheetHeader>
        <div className="my-8">
          <AddProductItemForm isPending={isPending} onSubmit={onSubmit} />
        </div>
        <SheetFooter>
          <Button type="submit" form="AddProductItemForm" disabled={isPending}>
            {isPending && <Loader2Icon className="mr-2 h-4 w-4 animate-spin" />}Хадгалах
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}

export default AddProductItemSheet
