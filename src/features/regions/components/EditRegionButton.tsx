import EditRegionForm from "./forms/EditRegionForm"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { Edit, Loader2 } from "lucide-react"
import React, { useState } from "react"

interface IProps {
  regionId: string
  onRegionUpdated: () => void
}

const EditRegionButton: React.FC<IProps> = ({ regionId, onRegionUpdated }) => {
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
            <SheetTitle>Бүсчлэл засварлах</SheetTitle>
            <SheetDescription>
              Энд бүсчлэлийн мэдээлэлд өөрчлөлт оруулна уу. Дуусаад хадгалах дээр дарна уу.
            </SheetDescription>
          </SheetHeader>
          <EditRegionForm
            regionId={regionId}
            onUpdating={(value) => setIsUpdating(value)}
            onRegionUpdated={() => {
              setOpen(false)
              onRegionUpdated()
            }}
          />
          <SheetFooter>
            <Button type="submit" form="EditRegionForm" disabled={isUpdating}>
              {isUpdating && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Хадгалах
            </Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </>
  )
}

export default EditRegionButton
