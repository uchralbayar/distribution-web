import { OrdersApi } from "../../api"
import { GetOrdersRequest } from "../../contracts/GetOrdersRequest"
import { keys } from "./keys"
import { keepPreviousData, useQuery } from "@tanstack/react-query"

export function useGetOrders(request: GetOrdersRequest) {
  return useQuery({
    queryKey: keys.list(request),
    queryFn: async () => await OrdersApi.get(request),
    staleTime: 30_000,
    placeholderData: keepPreviousData,
    retry: false,
  })
}
