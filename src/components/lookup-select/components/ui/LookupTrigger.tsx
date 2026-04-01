import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { ChevronsUpDown, X } from "lucide-react"
import * as React from "react"

export type LookupTriggerProps = {
  open: boolean
  disabled?: boolean
  className?: string
  label?: string
  allowClear?: boolean
  hasValue: boolean
  onClear?: () => void
  onTrigger?: () => void
}

export const LookupTrigger = React.forwardRef<HTMLButtonElement, LookupTriggerProps>(
  ({ open, disabled, className, label, allowClear = true, hasValue, onClear, onTrigger }, ref) => {
    return (
      <Button
        ref={ref}
        type="button"
        variant="outline"
        role="combobox"
        aria-expanded={open}
        disabled={disabled}
        className={cn("w-full justify-between", className)}
        onClick={onTrigger}
      >
        <span className="truncate text-left font-normal">{label}</span>
        <div className="flex items-center gap-1">
          {allowClear && hasValue ? (
            <X
              className="h-4 w-4 opacity-60 hover:opacity-100"
              onClick={(e) => {
                e.preventDefault()
                e.stopPropagation()
                onClear?.()
              }}
            />
          ) : null}
          <ChevronsUpDown className="ml-1 h-4 w-4 shrink-0 opacity-50" />
        </div>
      </Button>
    )
  }
)

LookupTrigger.displayName = "LookupTrigger"
