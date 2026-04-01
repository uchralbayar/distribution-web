import { SapSaleOrderResponse } from "../sale-order-list/sale-order-schema"
import { useSendSaleOrder } from "./useSendSaleOrder"
import ErrorToast from "@/components/error-toast"
import { toast } from "@/components/ui/use-toast"
import { Loader2, RefreshCcwIcon } from "lucide-react"
import React from "react"

interface IProps {
  saleOrder: SapSaleOrderResponse
  onDataChanged: () => void
}

export const SendSaleOrderButton: React.FC<IProps> = ({ saleOrder, onDataChanged }) => {
  const { isPending, mutateAsync } = useSendSaleOrder(saleOrder.id)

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

  if (saleOrder.sendStatus?.id === 3) {
    return <div></div>
  }

  return (
    <>
      {isPending ? (
        <Loader2 className="h-5 w-5 animate-spin hover:text-orange-400" />
      ) : (
        <RefreshCcwIcon className={"h-5 w-5 cursor-pointer hover:text-orange-400"} onClick={onSubmit} />
      )}
    </>
  )
}
