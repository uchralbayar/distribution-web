"use client"

import useGetCustomers from "../hooks/useGetCustomers"
import NewCustomerForm from "./forms/NewCustomerForm"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Loader2, Plus } from "lucide-react"
import React, { useState } from "react"

const NewCustomerButton = () => {
  const [open, setOpen] = useState<boolean>(false)
  const [isCreating, setIsCreating] = useState<boolean>(false)
  const { refetch } = useGetCustomers()

  return (
    <>
      {isCreating ? (
        <div className="flex items-center gap-2 hover:text-blue-600">
          <Loader2 className="h-5 w-5 animate-spin" />
          <span>Шинэ харилцагч бүртгэх</span>
        </div>
      ) : (
        <div
          className="flex cursor-pointer items-center gap-2 hover:text-blue-600"
          onClick={() => setOpen(true)}
        >
          <Plus className="h-5 w-5" />
          <span>Шинэ харилцагч бүртгэх</span>
        </div>
      )}
      <Sheet open={open} onOpenChange={(value) => setOpen(value)}>
        <SheetContent className="min-w-[400px] sm:min-w-[540px]">
          <SheetHeader>
            <SheetTitle>Шинэ харилцагч бүртгэх</SheetTitle>
            <SheetDescription>
              Энд шинэ харилцагчийн мэдээлэл оруулна уу. Дуусаад хадгалах дээр дарна уу.
            </SheetDescription>
          </SheetHeader>
          <NewCustomerForm
            onCreating={(value) => setIsCreating(value)}
            onCustomerCreated={() => {
              setOpen(false)
              refetch()
            }}
          />
          <SheetFooter>
            <Button type="submit" form="NewCustomerForm" disabled={isCreating}>
              {isCreating && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}Хадгалах
            </Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </>
  )
}

export default NewCustomerButton
