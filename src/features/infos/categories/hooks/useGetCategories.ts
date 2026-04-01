import { getCategories } from "../categories-api"
import { useQuery } from "@tanstack/react-query"

export const useGetCategories = (query?: string) => {
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ["get-categories", query],
    queryFn: () => getCategories(query),
    retry: false,
  })

  return { data: data!, isLoading, error: error as any, refetch }
}
