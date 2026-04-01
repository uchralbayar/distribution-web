import { Edit, Key, Loader2 } from "lucide-react"
import React from "react"

interface IProps {
  isPending?: boolean
  isDeleted?: boolean
  onClick?: React.MouseEventHandler<SVGSVGElement>
}

export const KeyIconButton: React.FC<IProps> = ({ isPending, isDeleted, onClick }) => {
  return isPending ? (
    <Loader2 className="h-4 w-4 animate-spin hover:text-orange-400" />
  ) : isDeleted ? (
    <Key className="pointer-events-none h-4 w-4 text-gray-400 opacity-50" />
  ) : (
    <Key className="h-4 w-4 cursor-pointer hover:text-orange-400" onClick={onClick} />
  )
}
