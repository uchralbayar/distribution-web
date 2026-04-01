import { Button } from "@/components/ui/button"
import { BanIcon, Loader2 } from "lucide-react"
import React from "react"

interface IProps {
  text: string
  isPending?: boolean
  onClick?: React.MouseEventHandler<HTMLButtonElement>
}

const CancelButton: React.FC<IProps> = ({ text, isPending, onClick }) => {
  return (
    <Button onClick={onClick} disabled={isPending}>
      {isPending ? <Loader2 className="mr-1 h-4 w-4 animate-spin" /> : <BanIcon className="mr-1 h-4 w-4" />}
      <span>{text}</span>
    </Button>
  )
}

export default CancelButton
