"use client"

import { Button } from "@/components/ui/button"
import { RefreshCw } from "lucide-react"
import React from "react"

interface IProps {
  disabled: boolean
  onRefresh: () => void
}

const RefreshButton: React.FC<IProps> = ({ disabled, onRefresh }) => {
  return (
    <Button
      className="flex items-center gap-2"
      variant="ghost"
      onClick={() => onRefresh()}
      disabled={disabled}
    >
      <RefreshCw className="h-5 w-5" />
      <span>Сэргээх</span>
    </Button>
  )
}

export default RefreshButton
