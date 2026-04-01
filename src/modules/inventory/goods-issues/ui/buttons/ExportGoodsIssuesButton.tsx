import { useExportGoodsIssues } from "../../data/use-cases/mutations/useExportGoodsIssues"
import { GoodsIssueFilterParams } from "../list/filters/schema"
import ErrorToast from "@/components/error-toast"
import { Button } from "@/components/ui/button"
import { excelFileName } from "@/lib/utils"
import { ExternalLinkIcon, Loader2 } from "lucide-react"
import React from "react"

interface IProps {
  filterParams: GoodsIssueFilterParams
}

export const ExportGoodsIssuesButton: React.FC<IProps> = ({ filterParams }) => {
  const { isPending, mutateAsync } = useExportGoodsIssues(filterParams)

  const handleSubmit = async () => {
    try {
      const response = await mutateAsync()
      const downloadFileName = excelFileName(response.headers["content-disposition"])
      const url = window.URL.createObjectURL(response.data)
      const link = document.createElement("a")
      link.href = url
      link.download = downloadFileName
      document.body.appendChild(link)
      link.click()
      link.remove()
    } catch (error) {
      ErrorToast(error)
    }
  }

  return (
    <Button onClick={handleSubmit} disabled={isPending}>
      {isPending ? (
        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
      ) : (
        <ExternalLinkIcon className="mr-2 h-4 w-4" />
      )}
      Экспортлох
    </Button>
  )
}
