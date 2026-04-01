import { Button } from "@/components/ui/button"
import { Ban, Loader2 } from "lucide-react"
import React from "react"

type DiscardButtonProps = {
  isLoading?: boolean
  disabled?: boolean
  onClick?: () => void
}

export const DiscardButton = ({ isLoading, disabled, onClick }: DiscardButtonProps) => {
  return (
    <Button variant={"outline"} size="sm" disabled={disabled || isLoading} onClick={onClick}>
      {isLoading ? <Loader2 className="mr-1 h-4 w-4" /> : <Ban className="mr-1 h-4 w-4" />}
      Цуцлах
    </Button>
  )
}
