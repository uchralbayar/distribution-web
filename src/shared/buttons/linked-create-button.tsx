import { CreateButton } from "./create-button"
import Link from "next/link"
import React from "react"

type Props = {
  href: string
  text: string
}

export function LinkedCreateButton({ text, href }: Props) {
  return (
    <Link href={href}>
      <CreateButton text={text} />
    </Link>
  )
}
