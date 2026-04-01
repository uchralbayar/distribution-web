import { Loader2, RefreshCw } from "lucide-react"
import React from "react"

type Props = {
  text?: string
  isPending?: boolean
}

export function RestoreButtonContent({ text = "Сэргээх", isPending = false }: Props) {
  return (
    <>
      {isPending ? (
        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
      ) : (
        <RefreshCw className="mr-2 h-5 w-5" />
      )}
      <span>{text}</span>
    </>
  )
}
