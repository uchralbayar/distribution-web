"use client"

import FilterTransportOrderForm from "../forms/FilterTransportOrderForm"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { Filter, Loader2, Save } from "lucide-react"
import React, { useState } from "react"

interface IProps {
  disabled: boolean
  onFilterChanged: () => void
}

const FilterTransportOrderButton: React.FC<IProps> = ({ disabled, onFilterChanged }) => {
  const [open, setOpen] = useState<boolean>(false)
  const [isChanging, setIsChanging] = useState<boolean>(false)

  return (
    <>
      <Button
        variant="ghost"
        className="flex items-center gap-2 hover:text-info"
        onClick={() => setOpen(true)}
        disabled={disabled}
      >
        <Filter className="h-5 w-5" />
        <span>Шүүлт</span>
      </Button>
      <Sheet open={open} onOpenChange={(value) => setOpen(value)}>
        <SheetContent className="min-w-[400px] sm:min-w-[540px]">
          <SheetHeader>
            <SheetTitle>Захиалгын шүүлт</SheetTitle>
            <SheetDescription>
              Энд захиалгын шүүлтэд өөрчлөлт оруулна уу. Дуусаад хадгалах дээр дарна уу.
            </SheetDescription>
          </SheetHeader>
          <FilterTransportOrderForm
            onChanging={(value) => setIsChanging(value)}
            onFilterChanged={() => {
              setOpen(false)
              onFilterChanged()
            }}
          />
          <SheetFooter>
            <Button type="submit" form="FilterTransportOrderForm" disabled={disabled || isChanging}>
              {isChanging && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {!isChanging && <Save className="mr-2 h-4 w-4" />}
              Хадгалах
            </Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </>
  )
}

export default FilterTransportOrderButton
