import { EditButton } from "./edit-button"
import Link from "next/link"
import React from "react"

interface EditButtonProps {
  text?: string
  href: string
  disabled?: boolean
}

export const LinkedEditButton: React.FC<EditButtonProps> = ({ text, href, disabled }) => {
  return (
    <Link href={href} className={disabled ? "pointer-events-none" : ""}>
      <EditButton text={text} disabled={disabled} />
    </Link>
  )
}
