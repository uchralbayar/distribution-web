import { getCategoryById } from "../categories-api"
import { useQuery } from "@tanstack/react-query"

export const useGetCategoryById = (id: string) => {
  const { data, isLoading, isFetching, error, refetch } = useQuery({
    queryKey: ["get-category-by-id", id],
    queryFn: () => getCategoryById(id),
    retry: false,
  })

  return { data, isLoading: isLoading || isFetching, error: error as any, refetch }
}
