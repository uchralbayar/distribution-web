import { Button } from "@/components/ui/button"
import { Loader2, Save } from "lucide-react"
import React from "react"

type Props = {
  type?: "button" | "submit" | "reset"
  form?: string
  isPending?: boolean
  disabled?: boolean
  className?: string
  onClick?: () => void
}

export const SaveButton = ({ type = "submit", form, isPending, disabled, className, onClick }: Props) => {
  return (
    <Button
      type={type}
      form={form}
      disabled={disabled || isPending}
      className={className}
      onClick={onClick}
    >
      {isPending ? <Loader2 className="mr-1 h-4 w-4 animate-spin" /> : <Save className="mr-1 h-4 w-4" />}
      <span>Хадгалах</span>
    </Button>
  )
}
