import { Button } from "@/components/ui/button"
import { CheckCheck, Loader2, X } from "lucide-react"
import React from "react"

type Props = {
  text: string
  isCancel?: boolean
  isPending?: boolean
  disabled?: boolean
  onClick: () => void
}

export function ToOrCancelButton({ text, isCancel, isPending, disabled, onClick }: Props) {
  const icon = () => {
    if (isPending) return <Loader2 className="mr-2 h-4 w-4 animate-spin" />
    if (isCancel) return <X className="mr-2 h-4 w-4" />
    return <CheckCheck className="mr-2 h-4 w-4" />
  }

  const caption = (value?: string) => {
    if (isCancel) {
      return (
        <p className="flex flex-col">
          <span className="text-xs opacity-50">{value}</span>
          Цуцлах
        </p>
      )
    }
    return <span>{value}</span>
  }

  return (
    <Button onClick={onClick} disabled={disabled || isPending}>
      {icon()} {caption(text)}
    </Button>
  )
}
