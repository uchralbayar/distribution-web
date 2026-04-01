import { getForSelector } from "../transports-api"
import { useQuery } from "@tanstack/react-query"

export const useGetTransportsForSelector = () => {
  const { data, isPending, error } = useQuery({
    queryKey: ["get-transports-for-selector"],
    queryFn: async () => {
      return await getForSelector()
    },
    retry: false,
  })

  return { data, isLoading: isPending, error: error as any }
}
