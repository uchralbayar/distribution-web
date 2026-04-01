"use client"

import { useCreatePriceAction } from "../hooks/usePriceActions"
import CreateTransportPriceForm from "./forms/create-transport-price-form"
import { CreateButton } from "@/shared/buttons/create-button"
import { SaveButton } from "@/shared/buttons/save-button"
import { SheetForm } from "@/shared/dialogs/sheet-form"
import React, { useState } from "react"

export function CreatePriceSheet() {
  const [open, setOpen] = useState(false)
  const { isPending, handleSubmit } = useCreatePriceAction(() => setOpen(false))
  return (
    <SheetForm
      title="Шинэ тээврийн тариф бүртгэх"
      open={open}
      onOpenChange={setOpen}
      form={<CreateTransportPriceForm onSubmit={handleSubmit} />}
      footer={<SaveButton form="CreateTransportPriceForm" isPending={isPending} />}
    >
      <CreateButton text="Шинэ тээврийн тариф бүртгэх" onClick={() => setOpen(true)} />
    </SheetForm>
  )
}
