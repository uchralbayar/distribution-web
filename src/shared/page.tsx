import { cn } from "@/lib/utils"
import React, { ReactNode } from "react"

interface IProps {
  className?: string
  children?: ReactNode
}

export const Page: React.FC<IProps> = ({ className, children }) => {
  return <main className={cn("grid flex-1 auto-rows-max gap-4", className)}>{children}</main>
}
