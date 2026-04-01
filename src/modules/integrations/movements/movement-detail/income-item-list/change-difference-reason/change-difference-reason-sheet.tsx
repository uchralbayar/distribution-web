import { IncomeItemResponse } from "../income-item-schema"
import { ChangeDifferenceReasonForm } from "./change-difference-reason-form"
import { ChangeDifferenceReasonRequest } from "./change-difference-reason-form-schema"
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
  incomeItem: IncomeItemResponse
  setOpen: (value: boolean) => void
  onSubmit: (request: ChangeDifferenceReasonRequest) => void
}

export const ChangeDifferemceReasonSheet: React.FC<IProps> = ({
  open,
  isPending,
  incomeItem,
  setOpen,
  onSubmit,
}) => {
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent side="right">
        <SheetHeader>
          <SheetTitle>Зөрүү шалтгаан тохируулах</SheetTitle>
          <SheetDescription>
            Энд тухайн барааны зөрүүний шалтгаан тохируулна уу. Дуусаад хадгалах дээр дарна уу.
          </SheetDescription>
        </SheetHeader>
        <div className="my-8">
          <ChangeDifferenceReasonForm isPending={isPending} incomeItem={incomeItem} onSubmit={onSubmit} />
        </div>
        <SheetFooter>
          <Button type="submit" form="ChangeDifferenceReasonForm" disabled={isPending}>
            {isPending && <Loader2Icon className="mr-2 h-4 w-4 animate-spin" />}Хадгалах
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}
