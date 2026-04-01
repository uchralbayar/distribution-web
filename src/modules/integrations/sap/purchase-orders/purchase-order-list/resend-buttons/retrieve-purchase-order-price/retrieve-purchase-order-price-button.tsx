import { PurchaseOrderResponse } from "../../purchase-order-schema"
import { useRetrievePurchaseOrderPrice } from "./useRetrievePurchaseOrderPrice"
import ErrorToast from "@/components/error-toast"
import { toast } from "@/components/ui/use-toast"
import { Loader2, RefreshCcwIcon } from "lucide-react"
import React from "react"

interface IProps {
  purchaseOrder: PurchaseOrderResponse
  onDataChanged: () => void
}

export const RetrievePurchaseOrderPriceButton: React.FC<IProps> = ({ purchaseOrder, onDataChanged }) => {
  const { isPending, mutateAsync } = useRetrievePurchaseOrderPrice(purchaseOrder.id)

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
