"use client"

import { ICustomerAddressType } from "../../../types/Responses/customer-address-type"
import EditCustomerAddressForm from "../../forms/EditCustomerBranchForm"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { Edit, Loader2, Plus } from "lucide-react"
import React, { useState } from "react"

interface IProps {
  customerId: string
  branches: ICustomerAddressType
  onBranchUpdated: () => void
}

const EditCustomerBranchButton: React.FC<IProps> = ({ customerId, branches, onBranchUpdated }) => {
  const [open, setOpen] = useState<boolean>(false)
  const [isUpdating, setIsUpdating] = useState<boolean>(false)

  return (
    <>
      {isUpdating ? (
        <Loader2 className="h-5 w-5 animate-spin content-center hover:text-orange-400" />
      ) : (
        <Edit
          className="h-5 w-5 cursor-pointer items-center hover:text-orange-400"
          onClick={() => setOpen(true)}
        />
      )}
      <Sheet open={open} onOpenChange={(value) => setOpen(value)}>
        <SheetContent className="min-w-[400px] sm:min-w-[540px]">
          <SheetHeader>
            <SheetTitle>Хаяг засварлах</SheetTitle>
            <SheetDescription>
              Энд хаягийн мэдээлэл оруулна уу. Дуусаад хадгалах дээр дарна уу.
            </SheetDescription>
          </SheetHeader>
          <EditCustomerAddressForm
            customerId={customerId}
            branches={branches}
            onUpdating={(value) => setIsUpdating(value)}
            onBranchUpdated={() => {
              onBranchUpdated()
            }}
          />
          <SheetFooter>
            <Button type="submit" form="EditCustomerBranchForm" disabled={isUpdating}>
              {isUpdating && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Хадгалах
            </Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </>
  )
}

export default EditCustomerBranchButton
