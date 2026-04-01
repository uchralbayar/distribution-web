import { Button } from "@/components/ui/button"
import { Loader2, Save } from "lucide-react"
import React from "react"

interface IProps {
  form?: string
  isPending?: boolean
}

const SaveButton: React.FC<IProps> = ({ form, isPending }) => {
  return (
    <Button type="submit" form={form} disabled={isPending}>
      {isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
      <span>Хадгалах</span>
    </Button>
  )
}

export default SaveButton
