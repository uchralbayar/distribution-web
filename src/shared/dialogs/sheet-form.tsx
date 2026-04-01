import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import React from "react"

export type SheetFormProps = {
  title: string
  description?: string | React.ReactElement
  open?: boolean
  onOpenChange?: (open: boolean) => void
  contentRef?: React.Ref<HTMLDivElement>
  form: React.ReactNode
  children?: React.ReactNode
  footer?: React.ReactNode
}

export function SheetForm(props: SheetFormProps) {
  const { title, description, open, onOpenChange, contentRef, form, children, footer } = props
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetTrigger asChild>{children}</SheetTrigger>
      <SheetContent ref={contentRef} side="right" className="flex flex-col p-4">
        <SheetHeader>
          <SheetTitle>{title}</SheetTitle>
          <SheetDescription>{description}</SheetDescription>
        </SheetHeader>
        <div className="my-4 min-h-0 flex-1 overflow-y-auto">{form}</div>
        <SheetFooter>
          <div className="flex w-full flex-col gap-2">
            {footer}
            <SheetClose asChild>
              <Button type="button" variant="outline">
                Гарах
              </Button>
            </SheetClose>
          </div>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}
