import { getForSelector } from "../apis"
import { useQuery } from "@tanstack/react-query"

export const useGetDriversForSelector = () => {
  const { data, isPending, error } = useQuery({
    queryKey: ["get-drivers-for-selector"],
    queryFn: async () => {
      return await getForSelector()
    },
    retry: false,
  })

  return { data, isLoading: isPending, error: error as any }
}
