import { Textarea } from "../ui/textarea"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"
import React from "react"

interface IProps {
  id: string
  label: string
  value?: string | number
  children?: React.ReactNode
  className?: string
}

const DetailHeaderInfoField: React.FC<IProps> = ({ id, label, value, children, className }) => {
  return (
    <div className="grid gap-1.5">
      <Label htmlFor={id} className="pl-3">
        {label}
      </Label>
      {children ? (
        <div className="flex items-center justify-between gap-4">
          <Input id={id} value={value} disabled={true} />
          <div className={cn("opacity-50", className)}>{children}</div>
        </div>
      ) : (
        <Input title={value?.toString()} id={id} value={value} disabled={true} />
      )}
    </div>
  )
}

export default DetailHeaderInfoField
