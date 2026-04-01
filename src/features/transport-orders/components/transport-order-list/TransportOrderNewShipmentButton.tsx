"use client"

import { ITransportOrderResponse } from "../../types/Responses/IOrderResponse"
import TransortOrderNewShipmentForm from "../forms/TransortOrderNewShipmentForm"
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
  onTransportOrderAddShipmentCreated: () => void
  transportOrderId: string
}

const TransportOrderNewShipmentButton: React.FC<IProps> = ({
  onTransportOrderAddShipmentCreated: onTransportOrderAddShipmentCreated,
  transportOrderId,
}) => {
  const [open, setOpen] = useState<boolean>(false)
  const [isCreating, setIsCreating] = useState<boolean>(false)

  return (
    <>
      {isCreating ? (
        <Button variant="ghost" className="flex items-center gap-2 hover:text-info">
          <Loader2 className="h-5 w-5 animate-spin" />
          <span>Шинэ ачилт бүртгэх</span>
        </Button>
      ) : (
        <Button
          variant="ghost"
          className="ml-auto flex items-center gap-2 hover:text-info"
          onClick={() => setOpen(true)}
        >
          <Plus className="h-5 w-5" />
          <span>Шинэ ачилт бүртгэх</span>
        </Button>
      )}
      <Sheet open={open} onOpenChange={(value) => setOpen(value)}>
        <SheetContent className="min-w-[400px] sm:min-w-[540px]">
          <SheetHeader>
            <SheetTitle>Шинэ ачилт бүртгэх</SheetTitle>
            <SheetDescription>
              Энд шинэ ачилтын мэдээлэл оруулна уу. Дуусаад хадгалах дээр дарна уу.
            </SheetDescription>
          </SheetHeader>
          <TransortOrderNewShipmentForm
            onCreating={(value) => setIsCreating(value)}
            onTransportOrderAddShipmentCreated={() => {
              setOpen(false)
              onTransportOrderAddShipmentCreated()
            }}
            transportOrderId={transportOrderId}
          />
          <SheetFooter>
            <Button type="submit" form="TransortOrderNewShipmentForm" disabled={isCreating}>
              {isCreating && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Хадгалах
            </Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </>
  )
}

export default TransportOrderNewShipmentButton
