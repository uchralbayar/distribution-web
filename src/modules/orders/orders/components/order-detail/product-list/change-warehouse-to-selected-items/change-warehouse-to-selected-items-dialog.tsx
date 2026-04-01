import ChangeWarehouseToSelectedItemsForm from "./change-warehouse-to-selected-items-form"
import { ChangeWarehouseToSelectedItemsRequest } from "./change-warehouse-to-selected-items-form-schema"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Loader2Icon } from "lucide-react"
import { useState } from "react"

interface IProps {
  open: boolean
  isPending: boolean
  setOpen: (value: boolean) => void
  onSubmit: (request: ChangeWarehouseToSelectedItemsRequest) => void
}

const ChangeWarehouseToSelectedItemsDialog: React.FC<IProps> = ({ open, isPending, setOpen, onSubmit }) => {
  const [container, setContainer] = useState<HTMLElement | null>(null)
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent ref={setContainer} className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Агуулах хуваарилах</DialogTitle>
          <DialogDescription>
            Энд тухайн барааны мэдээлэл оруулна уу. Дуусаад хадгалах дээр дарна уу.
          </DialogDescription>
        </DialogHeader>
        <div className="my-8">
          <ChangeWarehouseToSelectedItemsForm
            container={container}
            isPending={isPending}
            onSubmit={onSubmit}
          />
        </div>
        <DialogFooter>
          <Button type="submit" form="ChangeWarehouseToSelectedItemsForm" disabled={isPending}>
            {isPending && <Loader2Icon className="mr-2 h-4 w-4 animate-spin" />}Хадгалах
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export default ChangeWarehouseToSelectedItemsDialog
