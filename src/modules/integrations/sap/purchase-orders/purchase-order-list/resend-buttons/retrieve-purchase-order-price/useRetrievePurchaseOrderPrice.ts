import { PurchaseOrdersRoutes } from "../../../api-routes"
import warehouseApi from "@/lib/warehouse-api"
import { useMutation } from "@tanstack/react-query"

const retrievePurchaseOrderPriceAsync = async (id: string) => {
  return await warehouseApi.put(PurchaseOrdersRoutes.retrievePrice(id))
}

export const useRetrievePurchaseOrderPrice = (id: string) => {
  const { isPending, mutateAsync } = useMutation({
    mutationKey: ["retrieve-purchase-order-price", id],
    mutationFn: async () => {
      await retrievePurchaseOrderPriceAsync(id)
    },
    retry: false,
  })

  return { isPending, mutateAsync }
}
