import { SaleOrdersRoutes } from "../api-routes"
import warehouseApi from "@/lib/warehouse-api"
import { useMutation } from "@tanstack/react-query"

const sendSaleOrderAsync = async (id: string) => {
  return await warehouseApi.put(SaleOrdersRoutes.send(id))
}

export const useSendSaleOrder = (id: string) => {
  const { isPending, mutateAsync } = useMutation({
    mutationKey: ["send-sale-order", id],
    mutationFn: async () => {
      await sendSaleOrderAsync(id)
    },
    retry: false,
  })

  return { isPending, mutateAsync }
}
