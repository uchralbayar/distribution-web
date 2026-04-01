import { useGetExportDistributes } from "../../hooks/useGetExportDistributes"
import { DistributeFilterParams } from "../distribute-list/distribute-filter/distribute-filter-schema"
import ErrorToast from "@/components/error-toast"
import { Button } from "@/components/ui/button"
import { ExternalLinkIcon, Loader2 } from "lucide-react"
import React from "react"

interface IProps {
  filterParams: DistributeFilterParams
}

export const ExportDistributeListButton: React.FC<IProps> = ({ filterParams }) => {
  const { isLoading, mutateAsync } = useGetExportDistributes(filterParams)

  const handleSubmit = async () => {
    try {
      const response = await mutateAsync()
      const downloadFileName = extractFileName(response.headers["content-disposition"])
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

  function extractFileName(disposition: string | undefined): string {
    if (!disposition) return "export.xlsx"

    const utf8Match = disposition.match(/filename\*\s*=\s*UTF-8''([^;]+)/)
    if (utf8Match?.[1]) return decodeURIComponent(utf8Match[1])

    const fallbackMatch = disposition.match(/filename="?([^";]+)"?/)
    if (fallbackMatch?.[1]) return fallbackMatch[1]

    return "export.xlsx"
  }

  return (
    <Button onClick={handleSubmit} disabled={isLoading}>
      {isLoading ? (
        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
      ) : (
        <ExternalLinkIcon className="mr-2 h-4 w-4" />
      )}
      Экспортлох
    </Button>
  )
}
