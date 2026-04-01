import { CreateButtonContent } from "./contents/create-button-content"
import { Button } from "@/components/ui/button"
import * as React from "react"

type Ref = React.ElementRef<typeof Button>
type Props = React.ComponentPropsWithoutRef<typeof Button> & {
  text?: string
  isPending?: boolean
}

export const CreateButton = React.forwardRef<Ref, Props>(function CreateButton(
  { type = "button", text, isPending = false, disabled, children, ...props },
  ref
) {
  return (
    <Button ref={ref} type={type} disabled={disabled || isPending} {...props}>
      {children ?? <CreateButtonContent text={text} isPending={isPending} />}
    </Button>
  )
})
