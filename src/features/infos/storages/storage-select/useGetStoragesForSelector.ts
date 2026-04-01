import { getForSelector, getForSelectorByDivision } from "../apis"
import { useQuery } from "@tanstack/react-query"

export const useGetStoragesForSelector = (divisionId: string) => {
  const { data, isPending, error } = useQuery({
    queryKey: ["get-storages-for-selector"],
    queryFn: async () => {
      if (divisionId) {
        return await getForSelectorByDivision(divisionId)
      } else {
        return await getForSelector()
      }
    },
    retry: false,
  })

  return { data, isLoading: isPending, error: error as any }
}
