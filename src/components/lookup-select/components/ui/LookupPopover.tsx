import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { cn } from "@/lib/utils"
import * as React from "react"

export type LookupPopoverProps = {
  open: boolean
  onOpenChange: (v: boolean) => void
  trigger: React.ReactNode
  content: React.ReactNode
  contentClassName?: string
}

export function LookupPopover(props: LookupPopoverProps) {
  const { open, onOpenChange, trigger, content, contentClassName } = props
  return (
    <Popover open={open} onOpenChange={onOpenChange}>
      <PopoverTrigger asChild>{trigger}</PopoverTrigger>
      <PopoverContent className={cn("w-[420px] p-0", contentClassName)} align="start">
        {content}
      </PopoverContent>
    </Popover>
  )
}
