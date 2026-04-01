import { PackageResponse } from "../package-schema"
import SetTariffForm from "./set-tariff-form"
import { SetTariffFromData } from "./set-tariff-form-schema"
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
  item: PackageResponse
  setOpen: (value: boolean) => void
  onSubmit: (request: SetTariffFromData) => void
}

const SetTariffSheet: React.FC<IProps> = ({ open, isPending, item, setOpen, onSubmit }) => {
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent side="right">
        <SheetHeader>
          <SheetTitle>Тариф тохируулах</SheetTitle>
          <SheetDescription>
            Энд тухайн түгээлтийн пакеж-нд тарифын мэдээлэл оруулна уу. Дуусаад хадгалах дээр дарна уу.
          </SheetDescription>
        </SheetHeader>
        <div className="my-8">
          <SetTariffForm isPending={isPending} item={item} onSubmit={onSubmit} />
        </div>
        <SheetFooter>
          <Button type="submit" form="SetTariffForm" disabled={isPending}>
            {isPending && <Loader2Icon className="mr-2 h-4 w-4 animate-spin" />}Хадгалах
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}

export default SetTariffSheet
