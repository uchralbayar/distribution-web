"use client"

import NewTransportOrderForm from "../forms/NewTransportOrderForm"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { Loader2, Plus } from "lucide-react"
import React, { useState } from "react"

interface IProps {
  onOrderCreated: () => void
}

const NewTransportOrderButton: React.FC<IProps> = ({ onOrderCreated }) => {
  const [open, setOpen] = useState<boolean>(false)
  const [isCreating, setIsCreating] = useState<boolean>(false)

  return (
    <>
      {isCreating ? (
        <Button variant="ghost" className="flex items-center gap-2 hover:text-info">
          <Loader2 className="h-5 w-5 animate-spin" />
          <span>Шинэ тээврийн захиалга бүртгэх</span>
        </Button>
      ) : (
        <Button
          variant="ghost"
          className="flex items-center gap-2 hover:text-info"
          onClick={() => setOpen(true)}
        >
          <Plus className="h-5 w-5" />
          <span>Шинэ тээврийн захиалга бүртгэх</span>
        </Button>
      )}
      <Sheet open={open} onOpenChange={(value) => setOpen(value)}>
        <SheetContent className="min-w-[400px] sm:min-w-[540px]">
          <SheetHeader>
            <SheetTitle>Шинэ тээврийн захиалга бүртгэх</SheetTitle>
            <SheetDescription>
              Энд шинэ тээврийн хэрэгслийн захиалгын мэдээлэл оруулна уу. Дуусаад хадгалах дээр дарна уу.
            </SheetDescription>
          </SheetHeader>
          <NewTransportOrderForm
            onCreating={(value) => setIsCreating(value)}
            onOrderCreated={() => {
              setOpen(false)
              onOrderCreated()
            }}
          />
          <SheetFooter>
            <Button type="submit" form="NewOrderForm" disabled={isCreating}>
              {isCreating && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Хадгалах
            </Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </>
  )
}

export default NewTransportOrderButton
