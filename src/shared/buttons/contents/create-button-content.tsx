import { Loader2, PlusCircle } from "lucide-react"
import React from "react"

type Props = {
  text?: string
  isPending?: boolean
}

export function CreateButtonContent({ text = "Үүсгэх", isPending = false }: Props) {
  return (
    <>
      {isPending ? (
        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
      ) : (
        <PlusCircle className="mr-2 h-5 w-5" />
      )}
      <span>{text}</span>
    </>
  )
}
