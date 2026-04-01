import { Button } from "@/components/ui/button"
import { Loader2, PlusCircle } from "lucide-react"
import React from "react"

interface IProps {
  text: string
  isPending?: boolean
  onClick?: React.MouseEventHandler<HTMLButtonElement>
}

const CreateButton: React.FC<IProps> = ({ text, isPending, onClick }) => {
  return (
    <Button onClick={onClick} disabled={isPending}>
      {isPending ? (
        <Loader2 className="mr-1 h-4 w-4 animate-spin" />
      ) : (
        <PlusCircle className="mr-1 h-4 w-4" />
      )}
      <span>{text}</span>
    </Button>
  )
}

export default CreateButton
