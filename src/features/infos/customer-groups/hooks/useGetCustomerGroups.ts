import {
  CustomerGroupFilterParams,
  getCustomerGroupFilterQuery,
} from "../components/customer-group-list/filters/schema"
import { getCustomerGroups } from "../customer-groups-api"
import { useQuery } from "@tanstack/react-query"

export const useGetCustomerGroups = (params: CustomerGroupFilterParams) => {
  const query = getCustomerGroupFilterQuery(params)

  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ["get-customer-groups", query],
    queryFn: () => getCustomerGroups(query),
    retry: false,
  })

  return { data: data!, isLoading, error: error as any, refetch }
}
