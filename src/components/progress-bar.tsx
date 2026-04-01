import { Progress } from "./ui/progress"
import { cn } from "@/lib/utils"
import React from "react"

type PropsType = {
  value: number
  className?: string
}

export const ProgressBar = ({ value, className }: PropsType) => {
  return (
    <div className={cn("flex items-center justify-center", className)}>
      <Progress value={value} />
      <span className={cn("absolute text-xs", value > 50 ? "text-white" : "")}>
        {value.toLocaleString("mn-MN", {
          maximumFractionDigits: 2,
        })}
        {" %"}
      </span>
    </div>
  )
}
