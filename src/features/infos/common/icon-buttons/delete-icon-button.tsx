import { Loader2, Trash2 } from "lucide-react"
import React from "react"

interface IProps {
  isPending?: boolean
  isDeleted?: boolean
  onClick?: React.MouseEventHandler<SVGSVGElement>
}

export const DeleteIconButton: React.FC<IProps> = ({ isPending, isDeleted, onClick }) => {
  return isPending ? (
    <Loader2 className="h-4 w-4 animate-spin hover:text-red-700" />
  ) : isDeleted ? (
    <Trash2 className="pointer-events-none h-4 w-4 text-gray-400 opacity-50" />
  ) : (
    <Trash2 className="h-4 w-4 cursor-pointer hover:text-red-700" onClick={onClick} />
  )
}
