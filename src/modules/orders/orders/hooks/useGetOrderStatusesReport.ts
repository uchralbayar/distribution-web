import { OrdersRoutes } from "../api-routes"
import { toUrl, OrderFilterParams } from "../components/order-list/filters/schema"
import warehouseApi from "@/lib/warehouse-api"
import { useMutation } from "@tanstack/react-query"

const getOrderStatusesReportAsync = async (query?: string) => {
  const { data } = await warehouseApi.get(OrdersRoutes.getStatusesReport(query), { responseType: "blob" })
  return data
}

export const useGetOrderStatusesReport = (params: OrderFilterParams) => {
  const query = toUrl(params)

  const { data, isPending, error, mutateAsync } = useMutation({
    mutationKey: ["orders", "statuses-report", params],
    mutationFn: async () => {
      return await getOrderStatusesReportAsync(query)
    },
    retry: false,
  })

  return { data, isLoading: isPending, error: error as any, mutateAsync }
}
