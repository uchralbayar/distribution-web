import { IntegrateCategoryData } from "./integrate-brand-form-schema"
import IntegrateCategoryForm from "./integrate-category-form"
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
  isIntegrating: boolean
  setOpen: (value: boolean) => void
  onSubmit: (request: IntegrateCategoryData) => void
}

const IntegrateCategorySheet: React.FC<IProps> = ({ open, isIntegrating, setOpen, onSubmit }) => {
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent side="right">
        <SheetHeader>
          <SheetTitle>Брендийн интеграци хийх</SheetTitle>
          <SheetDescription>Энд барааны брендийн мэдээлэл интеграци хийнэ үү.</SheetDescription>
        </SheetHeader>
        <div className="my-8">
          <IntegrateCategoryForm isIntegrating={isIntegrating} onSubmit={onSubmit} />
        </div>
        <SheetFooter>
          <Button type="submit" form="IntegrateBrandForm" disabled={isIntegrating}>
            {isIntegrating && <Loader2Icon className="mr-2 h-4 w-4 animate-spin" />}Хадгалах
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}

export default IntegrateCategorySheet
