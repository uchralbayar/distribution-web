import { ProductResponse } from "../product-schema"
import SetVolumeForm from "./set-volume-form"
import { SetVolumeFromData } from "./set-volume-form-schema"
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

interface IProps {
  open: boolean
  isPending: boolean
  item: ProductResponse
  setOpen: (value: boolean) => void
  onSubmit: (request: SetVolumeFromData) => void
}

const SetVolumeSheet: React.FC<IProps> = ({ open, isPending, item, setOpen, onSubmit }) => {
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent side="right">
        <SheetHeader>
          <SheetTitle>Эзлэхүүн тохируулах</SheetTitle>
          <SheetDescription>
            Энд тухайн пакежийн барааны мэдээлэлд эзлэхүүн тохируулна уу. Дуусаад хадгалах дээр дарна уу.
          </SheetDescription>
        </SheetHeader>
        <div className="my-8">
          <SetVolumeForm isPending={isPending} item={item} onSubmit={onSubmit} />
        </div>
        <SheetFooter>
          <Button type="submit" form="SetVolumeForm" disabled={isPending}>
            {isPending && <Loader2Icon className="mr-2 h-4 w-4 animate-spin" />}Хадгалах
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}

export default SetVolumeSheet
