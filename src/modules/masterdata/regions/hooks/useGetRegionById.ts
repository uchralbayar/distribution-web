import api from "@/lib/api"
import { useQuery } from "@tanstack/react-query"

export function useGetRegionById(id: string) {
  return useQuery({
    queryKey: ["regions", id],
    queryFn: async () => {
      const { data } = await api.get(`/regions/${id}`)
      return data
    },
    retry: false,
  })
}
