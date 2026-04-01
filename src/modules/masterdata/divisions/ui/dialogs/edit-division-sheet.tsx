import { useGetDivisionById } from "../../data/use-cases/queries/useGetDivisionById"
import { useUpdateDivisionAction } from "../actions/useUpdateDivisionAction"
import { DivisionConstants } from "../constants"
import { DivisionForm } from "../form"
import DivisionFormSkeleton from "../form/skeleton"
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

export function EditDivisionSheet({ id, open, onOpenChange, onPendingChange, onSuccess, children }: Props) {
  const { isLoading, error, data } = useGetDivisionById(id, open)
  const { isPending, handleSubmit } = useUpdateDivisionAction(id, onSuccess)
  const [container, setContainer] = useState<HTMLElement | null>(null)

  useEffect(() => onPendingChange?.(isPending), [isPending])

  return (
    <SheetForm
      title={DivisionConstants.texts.edit.sheetTitle}
      description={DivisionConstants.texts.edit.sheetDescription}
      open={open}
      onOpenChange={onOpenChange}
      contentRef={setContainer}
      form={
        isLoading ? (
          <DivisionFormSkeleton />
        ) : error ? (
          <ViewError error={error} />
        ) : (
          <DivisionForm
            entityId={id}
            defaultValues={data}
            container={container}
            isPending={isPending}
            onSubmit={handleSubmit}
          />
        )
      }
      footer={<SaveButton form="DivisionForm" isPending={isPending} />}
    >
      {children}
    </SheetForm>
  )
}
