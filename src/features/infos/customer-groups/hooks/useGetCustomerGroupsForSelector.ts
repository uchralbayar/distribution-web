import { getCustomerGroupsForSelectorAsync } from "../customer-groups-api"
import { useQuery } from "@tanstack/react-query"

export const useGetCustomerGroupsForSelector = () => {
  const { data, isLoading, error } = useQuery({
    queryKey: ["get-customer-groups-for-selector"],
    queryFn: async () => {
      return await getCustomerGroupsForSelectorAsync()
    },
    retry: false,
  })

  return { data, isLoading, error: error as any }
}
