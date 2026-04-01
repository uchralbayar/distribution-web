import { getCategoriesForSelectorAsync } from "../categories-api"
import { useQuery } from "@tanstack/react-query"

export const useGetCategoriesForSelector = () => {
  const { data, isPending, error } = useQuery({
    queryKey: ["get-categories-for-selector"],
    queryFn: async () => {
      return await getCategoriesForSelectorAsync()
    },
    retry: false,
  })

  return { data, isLoading: isPending, error: error as any }
}
