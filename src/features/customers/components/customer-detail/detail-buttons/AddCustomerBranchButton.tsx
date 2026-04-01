"use client"

import AddCustomerBranchForm from "../../forms/AddCustomerBranchForm"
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
  customerId: string
  onAddressCreated: () => void
}

const AddCustomerBranchButton: React.FC<IProps> = ({ customerId, onAddressCreated }) => {
  const [open, setOpen] = useState<boolean>(false)
  const [isCreating, setIsCreating] = useState<boolean>(false)

  return (
    <>
      <Button onClick={() => setOpen(true)} disabled={isCreating} className="hover:text-primary">
        {isCreating ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : <Plus className="mr-2 h-5 w-5" />}
        <span>Шинэ хаяг нэмэх</span>
      </Button>
      <Sheet open={open} onOpenChange={(value) => setOpen(value)}>
        <SheetContent className="min-w-[400px] sm:min-w-[540px]">
          <SheetHeader>
            <SheetTitle>Шинэ хаяг нэмэх</SheetTitle>
            <SheetDescription>
              Энд шинэ хаягийн мэдээлэл оруулна уу. Дуусаад хадгалах дээр дарна уу.
            </SheetDescription>
          </SheetHeader>
          <AddCustomerBranchForm
            customerId={customerId}
            onCreating={(value) => setIsCreating(value)}
            onBranchCreated={() => {
              setOpen(false)
              onAddressCreated()
            }}
          />
          <SheetFooter>
            <Button type="submit" form="AddCustomerBranchForm" disabled={isCreating}>
              {isCreating && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Хадгалах
            </Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </>
  )
}

export default AddCustomerBranchButton
