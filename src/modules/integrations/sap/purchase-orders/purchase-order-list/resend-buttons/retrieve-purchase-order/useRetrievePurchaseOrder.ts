import { PurchaseOrdersRoutes } from "../../../api-routes"
import warehouseApi from "@/lib/warehouse-api"
import { useMutation } from "@tanstack/react-query"

const retrievePurchaseOrderAsync = async (id: string) => {
  return await warehouseApi.put(PurchaseOrdersRoutes.retrieve(id))
}

export const useRetrievePurchaseOrder = (id: string) => {
  const { isPending, mutateAsync } = useMutation({
    mutationKey: ["retrieve-purchase-order", id],
    mutationFn: async () => {
      await retrievePurchaseOrderAsync(id)
    },
    retry: false,
  })

  return { isPending, mutateAsync }
}
