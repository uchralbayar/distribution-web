import StorageSelector from "../../storages/storage-select/storage-selector"
import { Button } from "@/components/ui/button"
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
import React, { useState } from "react"

interface IProps {
  divisionId: string
  open: boolean
  isUpdating: boolean
  setOpen: (value: boolean) => void
  onSubmit: (sku: string) => void
}

const UpdateStoremanSheet: React.FC<IProps> = ({ divisionId, open, isUpdating, setOpen, onSubmit }) => {
  const [storageId, setStorageId] = useState("")

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent side="right">
        <SheetHeader>
          <SheetTitle>Байршил нэмэх</SheetTitle>
          <SheetDescription>Энд няравын байршил бүртгэж өгнө үү.</SheetDescription>
        </SheetHeader>
        <div className="my-8">
          <Label className="col-span-3">Байршил</Label>
          <StorageSelector
            value={storageId}
            onChange={(e) => setStorageId(e)}
            disabled={isUpdating}
            divisionId={divisionId}
          />
        </div>
        <SheetFooter>
          <Button onClick={() => onSubmit(storageId)} disabled={isUpdating}>
            {isUpdating && <Loader2Icon className="mr-2 h-4 w-4 animate-spin" />}Хадгалах
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}

export default UpdateStoremanSheet
