import { Edit, Edit2, Loader2 } from "lucide-react"
import React from "react"

type Props = {
  text?: string
  isPending?: boolean
}

export function EditButtonContent({ text = "Засах", isPending = false }: Props) {
  return (
    <>
      {isPending ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : <Edit className="mr-2 h-5 w-5" />}
      <span>{text}</span>
    </>
  )
}
