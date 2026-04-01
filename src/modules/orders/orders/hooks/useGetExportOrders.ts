import { OrderFilterParams } from "../components/order-list/filters/schema"
import warehouseApi from "@/lib/warehouse-api"
import { useMutation } from "@tanstack/react-query"

export function useGetExportOrders(params: OrderFilterParams) {
  return useMutation({
    mutationKey: ["orders", params, "export"],
    mutationFn: async () => {
      return await warehouseApi.get("/orders/export", { params, responseType: "blob" })
    },
    retry: false,
  })
}
