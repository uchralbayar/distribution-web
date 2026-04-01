import { useGetOrderStatusesReport } from "../../hooks/useGetOrderStatusesReport"
import { OrderFilterParams } from "../order-list/filters/schema"
import ErrorToast from "@/components/error-toast"
import { Button } from "@/components/ui/button"
import { Loader2, PrinterIcon } from "lucide-react"
import React from "react"

interface IProps {
  filterParams: OrderFilterParams
}

const OrderStatusesReportPrintButton: React.FC<IProps> = ({ filterParams }) => {
  const { isLoading, mutateAsync } = useGetOrderStatusesReport(filterParams)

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
    <Button onClick={handleSubmit} disabled={isLoading}>
      {isLoading ? (
        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
      ) : (
        <PrinterIcon className="mr-2 h-4 w-4" />
      )}
      Төлөвийн тайлан
    </Button>
  )
}

export default OrderStatusesReportPrintButton
