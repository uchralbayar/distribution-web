import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { cn } from "@/lib/utils"
import React, { ReactNode } from "react"

export interface IFormSheetProps {
  title: string
  description: string
  open: boolean
  onOpenChange?: (open: boolean) => void
  actions: ReactNode
  children: ReactNode
  className?: string
}

const FormSheet: React.FC<IFormSheetProps> = ({
  title,
  description,
  open,
  onOpenChange,
  actions,
  children,
  className,
}) => {
  return (
    <Sheet open={open} onOpenChange={onOpenChange} modal={false}>
      <SheetContent className={cn("min-w-[400px]", className)}>
        <SheetHeader>
          <SheetTitle>{title}</SheetTitle>
          <SheetDescription>{description}</SheetDescription>
        </SheetHeader>
        <div className="py-8">{children}</div>
        <SheetFooter>{actions}</SheetFooter>
      </SheetContent>
    </Sheet>
  )
}

export default FormSheet
