import { useGetOrderById } from "../../data/use-cases/queries/useGetOrderById"
import { useUpdateOrderAction } from "../actions/useUpdateOrderAction"
import { OrderConstants } from "../constants"
import { ChannelOrderForm } from "../forms/channel"
import OrderFormSkeleton from "../forms/channel/skeleton"
import { SaveButton } from "@/shared/buttons/save-button"
import { SheetForm } from "@/shared/dialogs/sheet-form"
import { ViewError } from "@/shared/view-error"
import React, { useEffect, useState } from "react"

type Props = {
  id: string
  open?: boolean
  onOpenChange?: (open: boolean) => void
  onPendingChange?: (pending: boolean) => void
  onSuccess?: () => void
  children?: React.ReactNode
}

export function EditChannelOrderSheet({
  id,
  open,
  onOpenChange,
  onPendingChange,
  onSuccess,
  children,
}: Props) {
  const { isLoading, error, data } = useGetOrderById(id, open)
  const { isPending, handleSubmit } = useUpdateOrderAction(id, onSuccess)
  const [container, setContainer] = useState<HTMLElement | null>(null)

  useEffect(() => onPendingChange?.(isPending), [isPending])

  return (
    <SheetForm
      title={OrderConstants.texts.edit.sheetTitle}
      description={OrderConstants.texts.edit.sheetDescription}
      open={open}
      onOpenChange={onOpenChange}
      contentRef={setContainer}
      form={
        isLoading ? (
          <OrderFormSkeleton />
        ) : error ? (
          <ViewError error={error} />
        ) : (
          <ChannelOrderForm
            defaultValues={{
              ...data!,
              date: new Date(data!.date),
              priority: data!.priority.id,
              customerId: data!.customerId!,
            }}
            container={container}
            isPending={isPending}
            onSubmit={handleSubmit}
          />
        )
      }
      footer={<SaveButton form="ChannelOrderForm" isPending={isPending} />}
    >
      {children}
    </SheetForm>
  )
}
