import { Loader2, Undo2Icon } from "lucide-react"
import React from "react"

interface IProps {
  isPending?: boolean
  isDeleted?: boolean
  onClick?: React.MouseEventHandler<SVGSVGElement>
}

export const RestoreIconButton: React.FC<IProps> = ({ isPending, isDeleted, onClick }) => {
  return isPending ? (
    <Loader2 className="h-4 w-4 animate-spin hover:text-orange-400" />
  ) : !isDeleted ? (
    <Undo2Icon className="pointer-events-none h-4 w-4 text-gray-400 opacity-50" />
  ) : (
    <Undo2Icon className="h-4 w-4 cursor-pointer hover:text-orange-400" onClick={onClick} />
  )
}
