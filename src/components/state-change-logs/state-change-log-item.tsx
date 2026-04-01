import { Badge } from "../ui/badge"
import { StateChangeLogResponse } from "./state-change-log-schema"
import { ArrowRightIcon } from "lucide-react"
import React from "react"

export const StateChangeLogItem: React.FC<StateChangeLogResponse> = ({
  oldState,
  newState,
  changedBy,
  changedOn,
}) => {
  return (
    <div className="space-y-2 bg-slate-100 px-4 py-2">
      <div className="flex items-center justify-between gap-2">
        <span className="text-sm font-semibold">{changedBy}</span>
        <span className="text-xs">{changedOn}</span>
      </div>
      <div className="flex items-center justify-between px-4">
        <Badge className="bg-gray-500">{oldState.description}</Badge>
        <ArrowRightIcon className="h-5" />
        <Badge>{newState.description}</Badge>
      </div>
    </div>
  )
}
