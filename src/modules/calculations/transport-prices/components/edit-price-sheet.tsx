"use client"

import { useUpdatePriceAction } from "../hooks/usePriceActions"
import { TransportPriceResponse } from "../types/response"
import CreateTransportPriceForm from "./forms/create-transport-price-form"
import { EditIconButton } from "@/features/infos/common/icon-buttons/edit-icon-button"
import { SaveButton } from "@/shared/buttons/save-button"
import { SheetForm } from "@/shared/dialogs/sheet-form"
import React, { useState } from "react"

interface Props {
  editD: TransportPriceResponse
}

export function EditPriceSheet({ editD }: Readonly<Props>) {
  const [open, setOpen] = useState(false)
  const { isPending, editSubmit } = useUpdatePriceAction(() => setOpen(false))
  return (
    <SheetForm
      title="Тээврийн тариф засах"
      open={open}
      onOpenChange={setOpen}
      form={<CreateTransportPriceForm onSubmit={editSubmit} editD={editD} />}
      footer={<SaveButton form="CreateTransportPriceForm" isPending={isPending} />}
    >
      <EditIconButton
        onClick={() => {
          setOpen(true)
          console.log("Clicked")
        }}
      />
    </SheetForm>
  )
}
