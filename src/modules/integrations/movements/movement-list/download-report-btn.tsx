import { MovementFilterParams } from "../movement-filter/movement-filter-schema"
import { useGetMovements } from "./useGetMovements"
import ErrorToast from "@/components/error-toast"
import { Button } from "@/components/ui/button"
import { FileSpreadsheet, Loader2 } from "lucide-react"

interface IProps {
  params: MovementFilterParams
}

export default function DownloadReportBtn({ params }: Readonly<IProps>) {
  const { isLoading, refetch } = useGetMovements(params, { enabled: false })

  const handleDownload = async () => {
    try {
      const response = await refetch()
      const items = response.data?.items ?? []
      if (items.length === 0) return

      const headers = [
        "Хөдөлгөөний дугаар",
        "SAP дугаар",
        "Огноо",
        "Зарлагын байршил",
        "Орлогын байршил",
        "Бэлтгэн нийлүүлэгч",
        "Худалдан авалтын захиалгын дугаар",
        "Зарлага илгээх",
        "Орлого илгээх",
        "Зөрүү төлөв",
        "Зарлага хийсэн",
        "Орлого хийсэн",
      ]

      const escapeCell = (value: string | null | undefined) => `"${(value ?? "").replaceAll('"', '""')}"`

      const rows = items.map((item) =>
        [
          item.number,
          item.sapNumber,
          item.date,
          `${item.outcomeStorageCode} - ${item.outcomeStorageName}`,
          `${item.incomeStorageCode} - ${item.incomeStorageName}`,
          item.vendorId ? `${item.vendorCode} - ${item.vendorName}` : "-",
          item.purchaseOrderNumber,
          `${item.outcomeSend.status.description} - ${
            item.outcomeSendToSap?.status.description || "SAP руу илгээгээгүй"
          }`,
          `${item.incomeSend.status.description} - ${
            item.incomeSendToSap?.status.description || "SAP руу илгээгээгүй"
          }`,
          item.differenceStatus?.description,
          item.outcomeBy,
          item.incomeBy,
        ]
          .map((cell) => escapeCell(cell))
          .join(",")
      )

      const csv = `\uFEFF${headers.join(",")}\n${rows.join("\n")}`
      const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" })
      const url = window.URL.createObjectURL(blob)
      const link = document.createElement("a")
      link.href = url
      link.download = `movements-report-${new Date().toISOString().slice(0, 10)}.csv`
      document.body.appendChild(link)
      link.click()
      link.remove()
      window.URL.revokeObjectURL(url)
    } catch (error) {
      ErrorToast(error)
    }
  }

  return (
    <Button variant="outline" size="sm" disabled={isLoading} onClick={handleDownload}>
      {isLoading ? (
        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
      ) : (
        <FileSpreadsheet className="mr-2 h-4 w-4" />
      )}
      Тайлан татах
    </Button>
  )
}
