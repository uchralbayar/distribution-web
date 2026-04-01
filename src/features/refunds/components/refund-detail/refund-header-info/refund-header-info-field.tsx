import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import React from "react"

interface IProps {
  id: string
  label: string
  value?: string | number
  children?: React.ReactNode
}

const RefundHeaderInfoField: React.FC<IProps> = ({ id, label, value, children }) => {
  return (
    <div className="grid gap-1.5">
      <Label htmlFor={id} className="pl-3">
        {label}
      </Label>
      {children ? (
        <div className="flex items-center justify-between gap-4">
          <Input id={id} value={value} disabled={true} />
          <div className="opacity-50">{children}</div>
        </div>
      ) : (
        <Input id={id} value={value} disabled={true} />
      )}
    </div>
  )
}

export default RefundHeaderInfoField
