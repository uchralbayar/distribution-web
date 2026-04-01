import { getBrands } from "../brands-api"
import { BrandFilterParams, getBrandFilterQuery } from "../components/brand-list/filters/schema"
import { useQuery } from "@tanstack/react-query"

export const useGetBrands = (params: BrandFilterParams) => {
  const query = getBrandFilterQuery(params)

  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ["get-customer-groups", query],
    queryFn: () => getBrands(query),
    retry: false,
  })

  return { data: data!, isLoading, error: error as any, refetch }
}
