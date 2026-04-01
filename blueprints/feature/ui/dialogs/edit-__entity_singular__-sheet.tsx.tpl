import { useGet__Entity__ById } from "../../data/use-cases/queries/useGet__Entity__ById"
import { useUpdate__Entity__Action } from "../actions/useUpdate__Entity__Action"
import { __Entity__Constants } from "../constants"
import { __Entity__Form } from "../form"
import __Entity__FormSkeleton from "../form/skeleton"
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

export function Edit__Entity__Sheet({ id, open, onOpenChange, onPendingChange, onSuccess, children }: Props) {
  const { isLoading, error, data } = useGet__Entity__ById(id, open)
  const { isPending, handleSubmit } = useUpdate__Entity__Action(id, onSuccess)
  const [container, setContainer] = useState<HTMLElement | null>(null)

  useEffect(() => onPendingChange?.(isPending), [isPending])

  return (
    <SheetForm
      title={__Entity__Constants.texts.edit.sheetTitle}
      description={__Entity__Constants.texts.edit.sheetDescription}
      open={open}
      onOpenChange={onOpenChange}
      contentRef={setContainer}
      form={
        isLoading ? (
          <__Entity__FormSkeleton />
        ) : error ? (
          <ViewError error={error} />
        ) : (
          <__Entity__Form
            defaultValues={data}
            container={container}
            isPending={isPending}
            onSubmit={handleSubmit}
          />
        )
      }
      footer={<SaveButton form="__Entity__Form" isPending={isPending} />}
    >
      {children}
    </SheetForm>
  )
}

