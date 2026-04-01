"use client"

import { Button } from "@/components/ui/button"
import { HelpCircleIcon } from "lucide-react"

export function HelpButton() {
  const handleClick = () => {
    const url = `${process.env.NEXT_PUBLIC_API_HOST}/help.pdf`
    window.open(url, "_blank", "noopener,noreferrer")
  }

  return (
    <Button title="Тусламж" variant="ghost" size="sm" onClick={handleClick}>
      <HelpCircleIcon />
    </Button>
  )
}
