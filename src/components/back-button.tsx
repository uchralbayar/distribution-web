import { Button } from "./ui/button"
import { Undo2 } from "lucide-react"
import { useRouter } from "next/navigation"
import React from "react"

interface IProps {
  className?: string
}

const BackButton: React.FC<IProps> = ({ className }) => {
  const router = useRouter()
  return (
    <Button variant="outline" onClick={() => router.back()} className={className}>
      <Undo2 className="mr-2 h-4 w-4" />
      Буцах
    </Button>
  )
}

export default BackButton
