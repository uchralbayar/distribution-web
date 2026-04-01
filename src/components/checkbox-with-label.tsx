import { Checkbox } from "./ui/checkbox"
import * as CheckboxPrimitive from "@radix-ui/react-checkbox"
import * as React from "react"

const CheckboxWithLabel = React.forwardRef<
  React.ElementRef<typeof CheckboxPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof CheckboxPrimitive.Root>
>(({ title, ...props }, ref) => (
  <div className="flex items-center space-x-2">
    <Checkbox id="terms" {...props} />
    <label
      htmlFor="terms"
      className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
    >
      {title}
    </label>
  </div>
))
CheckboxWithLabel.displayName = "CheckboxWithLabel"

export { CheckboxWithLabel }
