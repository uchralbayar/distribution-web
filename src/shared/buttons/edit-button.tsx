import { EditButtonContent } from "./contents/edit-button-content"
import { Button } from "@/components/ui/button"
import * as React from "react"

type Ref = React.ElementRef<typeof Button>
type Props = React.ComponentPropsWithoutRef<typeof Button> & {
  text?: string
  isPending?: boolean
}

export const EditButton = React.forwardRef<Ref, Props>(function EditButton(
  { type = "button", text, isPending = false, disabled, children, ...props },
  ref
) {
  return (
    <Button ref={ref} type={type} variant="outline" disabled={disabled || isPending} {...props}>
      {children ?? <EditButtonContent text={text} isPending={isPending} />}
    </Button>
  )
})
