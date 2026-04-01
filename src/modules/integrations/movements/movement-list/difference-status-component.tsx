import React from "react"

interface IProps {
  status: {
    id: number
    name: string
    description: string
  }
}

export const DifferenceStatusComponent = ({ status }: IProps) => {
  return <div className={status.id == 2 ? "text-red-600" : ""}>{status.description}</div>
}
