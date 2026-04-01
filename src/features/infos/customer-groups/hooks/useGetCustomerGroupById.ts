import { getCustomerGroupById } from "../customer-groups-api"
import { useQuery } from "@tanstack/react-query"

export const useGetCustomerGroupById = (id: string) => {
  const { data, isLoading, isFetching, error, refetch } = useQuery({
    queryKey: ["get-customer-group-by-id", id],
    queryFn: () => getCustomerGroupById(id),
    retry: false,
  })

  return { data, isLoading: isLoading || isFetching, error: error as any, refetch }
}
