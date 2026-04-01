import { usePrintGoodsIssues } from "../../data/use-cases/mutations/usePrintGoodsIssues"
import { GoodsIssueFilterParams } from "../list/filters/schema"
import ErrorToast from "@/components/error-toast"
import { Button } from "@/components/ui/button"
import { Loader2, PrinterIcon } from "lucide-react"
import React from "react"

interface IProps {
  filterParams: GoodsIssueFilterParams
}

export const PrintGoodsIssuesButton: React.FC<IProps> = ({ filterParams }) => {
  const { isPending, mutateAsync } = usePrintGoodsIssues(filterParams)

  const handleSubmit = async () => {
    try {
      const data = await mutateAsync()
      const url = URL.createObjectURL(new Blob([data], { type: "application/pdf" }))
      window.open(url, "_blank")
    } catch (error) {
      ErrorToast(error)
    }
  }

  return (
    <Button onClick={handleSubmit} disabled={isPending}>
      {isPending ? (
        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
      ) : (
        <PrinterIcon className="mr-2 h-4 w-4" />
      )}
      Баримт хэвлэх
    </Button>
  )
}
