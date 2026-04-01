import { PurchaseOrderResponse } from "../../purchase-order-schema"
import { useRetrievePurchaseOrder } from "./useRetrievePurchaseOrder"
import ErrorToast from "@/components/error-toast"
import { toast } from "@/components/ui/use-toast"
import { Loader2, RefreshCcwIcon } from "lucide-react"
import React from "react"

interface IProps {
  purchaseOrder: PurchaseOrderResponse
  onDataChanged: () => void
}

export const RetrievePurchaseOrderButton: React.FC<IProps> = ({ purchaseOrder, onDataChanged }) => {
  const { isPending, mutateAsync } = useRetrievePurchaseOrder(purchaseOrder.id)

  async function onSubmit() {
    try {
      await mutateAsync()

      toast({
        title: "Амжилттай",
        description: "Хүсэлт амжилттай хүлээн авлаа",
      })

      onDataChanged()
    } catch (error) {
      ErrorToast(error)
    }
  }

  return (
    <>
      {isPending ? (
        <Loader2 className="mr-1 h-4 w-4 animate-spin" />
      ) : (
        <RefreshCcwIcon className={"mr-1 h-4 w-4 cursor-pointer"} onClick={onSubmit} />
      )}
    </>
  )
}
