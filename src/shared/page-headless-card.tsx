import { Card, CardContent } from "../components/ui/card"
import React, { ReactNode } from "react"

interface IProps {
  className?: string
  children?: ReactNode
}

export const PageHeadlessCard: React.FC<IProps> = ({ className, children }) => {
  return (
    <Card className={className}>
      <CardContent>{children}</CardContent>
    </Card>
  )
}
