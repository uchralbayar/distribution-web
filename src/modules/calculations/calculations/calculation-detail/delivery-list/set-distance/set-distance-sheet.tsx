import { DeliveryResponse } from "../delivery-schema"
import SetDistanceForm from "./set-distance-form"
import { SetDistanceFromData } from "./set-distance-form-schema"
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
  item: DeliveryResponse
  setOpen: (value: boolean) => void
  onSubmit: (request: SetDistanceFromData) => void
}

const SetDistanceSheet: React.FC<IProps> = ({ open, isPending, item, setOpen, onSubmit }) => {
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent side="right">
        <SheetHeader>
          <SheetTitle>Явсан км тохируулах</SheetTitle>
          <SheetDescription>
            Энд тухайн түгээлтийн хүлгэлтэнд явсан км-ын мэдээлэл оруулна уу. Дуусаад хадгалах дээр дарна
            уу.
          </SheetDescription>
        </SheetHeader>
        <div className="my-8">
          <SetDistanceForm isPending={isPending} item={item} onSubmit={onSubmit} />
        </div>
        <SheetFooter>
          <Button type="submit" form="SetDistanceForm" disabled={isPending}>
            {isPending && <Loader2Icon className="mr-2 h-4 w-4 animate-spin" />}Хадгалах
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}

export default SetDistanceSheet
