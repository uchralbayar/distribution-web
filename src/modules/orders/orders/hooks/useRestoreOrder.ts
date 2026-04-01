import { OrdersRoutes } from "../api-routes"
import warehouseApi from "@/lib/warehouse-api"
import { useMutation } from "@tanstack/react-query"

const restoreOrderAsync = async (id: string) => {
  return await warehouseApi.put(OrdersRoutes.restore(id))
}

export const useRestoreOrder = (id: string) => {
  const { isPending, mutateAsync } = useMutation({
    mutationKey: ["restore-order", id],
    mutationFn: async () => {
      return await restoreOrderAsync(id)
    },
    retry: false,
  })

  return { isRestoring: isPending, restoreAsync: mutateAsync }
}
