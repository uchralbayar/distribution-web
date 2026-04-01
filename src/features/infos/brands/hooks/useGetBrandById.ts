import { getBrandById } from "../brands-api"
import { useQuery } from "@tanstack/react-query"

export const useGetBrandById = (id: string) => {
  const { data, isLoading, isFetching, error, refetch } = useQuery({
    queryKey: ["get-brand-by-id", id],
    queryFn: () => getBrandById(id),
    retry: false,
  })

  return { data, isLoading: isLoading || isFetching, error: error as any, refetch }
}
