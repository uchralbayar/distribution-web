import { useGetTransportById } from "../../data/use-cases/queries/useGetTransportById"
import { useUpdateTransportAction } from "../actions/useUpdateTransportAction"
import { TransportConstants } from "../constants"
import { TransportForm } from "../form"
import TransportFormSkeleton from "../form/skeleton"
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

export function EditTransportSheet({
  id,
  open,
  onOpenChange,
  onPendingChange,
  onSuccess,
  children,
}: Props) {
  const { isLoading, error, data } = useGetTransportById(id, open)
  const { isPending, handleSubmit } = useUpdateTransportAction(id, onSuccess)
  const [container, setContainer] = useState<HTMLElement | null>(null)

  useEffect(() => onPendingChange?.(isPending), [isPending])

  return (
    <SheetForm
      title={TransportConstants.texts.edit.sheetTitle}
      description={TransportConstants.texts.edit.sheetDescription}
      open={open}
      onOpenChange={onOpenChange}
      contentRef={setContainer}
      form={
        isLoading ? (
          <TransportFormSkeleton />
        ) : error ? (
          <ViewError error={error} />
        ) : (
          <TransportForm
            defaultValues={data}
            container={container}
            isPending={isPending}
            onSubmit={handleSubmit}
          />
        )
      }
      footer={<SaveButton form="TransportForm" isPending={isPending} />}
    >
      {children}
    </SheetForm>
  )
}
