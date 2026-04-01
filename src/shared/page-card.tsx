import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card"
import React, { ReactNode } from "react"

interface IProps {
  title?: string
  description?: string
  className?: string
  actions?: ReactNode
  children?: ReactNode
}

export const PageCard: React.FC<IProps> = ({ title, description, className, actions, children }) => {
  return (
    <Card className={className}>
      <CardHeader className="flex flex-row items-start">
        <div className="grid gap-2">
          <CardTitle>{title}</CardTitle>
          {description && <CardDescription>{description}</CardDescription>}
        </div>
        <div className="ml-auto flex gap-4">{actions}</div>
      </CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  )
}
