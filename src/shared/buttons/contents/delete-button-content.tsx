import { Loader2, Trash2 } from "lucide-react"
import React from "react"

type Props = {
  text?: string
  isPending?: boolean
}

export function DeleteButtonContent({ text = "Устгах", isPending = false }: Props) {
  return (
    <>
      {isPending ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : <Trash2 className="mr-2 h-5 w-5" />}
      <span>{text}</span>
    </>
  )
}
