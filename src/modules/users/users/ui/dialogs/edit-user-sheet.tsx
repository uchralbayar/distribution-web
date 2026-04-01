import { useGetUserById } from "../../data/use-cases/queries/useGetUserById"
import { useUpdateUserAction } from "../actions/useUpdateUserAction"
import { UserConstants } from "../constants"
import { UserForm } from "../form"
import UserFormSkeleton from "../form/skeleton"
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

export function EditUserSheet({ id, open, onOpenChange, onPendingChange, onSuccess, children }: Props) {
  const { isLoading, error, data } = useGetUserById(id, open)
  const { isPending, handleSubmit } = useUpdateUserAction(id, onSuccess)
  const [container, setContainer] = useState<HTMLElement | null>(null)

  useEffect(() => onPendingChange?.(isPending), [isPending])

  return (
    <SheetForm
      title={UserConstants.texts.edit.sheetTitle}
      description={UserConstants.texts.edit.sheetDescription}
      open={open}
      onOpenChange={onOpenChange}
      contentRef={setContainer}
      form={
        isLoading ? (
          <UserFormSkeleton />
        ) : error ? (
          <ViewError error={error} />
        ) : (
          <UserForm
            entityId={id}
            defaultValues={data}
            container={container}
            isPending={isPending}
            onSubmit={handleSubmit}
          />
        )
      }
      footer={<SaveButton form="UserForm" isPending={isPending} />}
    >
      {children}
    </SheetForm>
  )
}
