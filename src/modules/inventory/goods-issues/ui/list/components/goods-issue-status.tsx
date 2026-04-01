import {
  CheckCircleTwoTone,
  ClockCircleTwoTone,
  InfoCircleTwoTone,
  PlusCircleTwoTone,
} from "@ant-design/icons"
import React from "react"

type Props = {
  id: number
  name: string
  description: string
}

export const GoodsIssueStatusComponent = ({ id, name, description }: Props) => {
  let statusColor = ""
  let statusIcon = null

  if (name === "Created") {
    statusIcon = <PlusCircleTwoTone twoToneColor="#3b82f6" />
  } else if (name === "Preparing" || name === "Prepared") {
    statusIcon = <InfoCircleTwoTone twoToneColor="#fb923c" />
  } else if (name === "Progressing") {
    statusIcon = <ClockCircleTwoTone twoToneColor="#eb2f96" />
  } else {
    statusIcon = <CheckCircleTwoTone twoToneColor="#22c55e" />
  }

  return (
    <div className={`flex items-center justify-start gap-2 font-medium ${statusColor}`}>
      {statusIcon}
      {description}
    </div>
  )
}
