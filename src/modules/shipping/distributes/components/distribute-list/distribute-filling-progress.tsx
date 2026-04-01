import { ProgressBar } from "@/components/progress-bar"
import React from "react"

interface IProps {
  value: number
  total: number
}

export const DistributeFillingProgress: React.FC<IProps> = ({ value, total }) => {
  return <ProgressBar value={total == 0 ? 0 : (value * 100) / total} />
}
