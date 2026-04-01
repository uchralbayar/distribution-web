import { OrdersApi } from "../../api"
import { keys } from "./keys"
import { useQuery } from "@tanstack/react-query"

export function useGetOrderById(id: string, enabled?: boolean) {
  return useQuery({
    queryKey: keys.detail(id),
    queryFn: async () => await OrdersApi.getById(id),
    enabled,
    staleTime: 60_000,
    retry: false,
  })
}
