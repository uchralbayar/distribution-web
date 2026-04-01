import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "../ui/sheet"
import { StateChangeLogItem } from "./state-change-log-item"
import { StateChangeLogResponse } from "./state-change-log-schema"
import React from "react"

interface IProps {
  title: string
  description: string
  open: boolean
  data: StateChangeLogResponse[]
  setOpen: (value: boolean) => void
}

export const StateChangeLogSheet: React.FC<IProps> = ({ title, description, open, data, setOpen }) => {
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent side="right" className="min-w-[450px] overflow-auto">
        <SheetHeader>
          <SheetTitle>{title}</SheetTitle>
          <SheetDescription>{description}</SheetDescription>
        </SheetHeader>
        <div className="my-8 space-y-4">{data.map((log) => StateChangeLogItem(log))}</div>
      </SheetContent>
    </Sheet>
  )
}
