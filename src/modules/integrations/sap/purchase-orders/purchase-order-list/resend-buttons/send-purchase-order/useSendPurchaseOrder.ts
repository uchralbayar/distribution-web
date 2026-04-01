import { PurchaseOrdersRoutes } from "../../../api-routes"
import warehouseApi from "@/lib/warehouse-api"
import { useMutation } from "@tanstack/react-query"

const sendPurchaseOrderAsync = async (id: string) => {
  return await warehouseApi.put(PurchaseOrdersRoutes.send(id))
}

export const useSendPurchaseOrder = (id: string) => {
  const { isPending, mutateAsync } = useMutation({
    mutationKey: ["send-purchase-order", id],
    mutationFn: async () => {
      await sendPurchaseOrderAsync(id)
    },
    retry: false,
  })

  return { isPending, mutateAsync }
}
