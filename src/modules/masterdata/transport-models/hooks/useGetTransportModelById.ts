import api from "@/lib/api"
import { useQuery } from "@tanstack/react-query"

export function useGetTransportModelById(id: string) {
  return useQuery({
    queryKey: ["transport-models", id],
    queryFn: async () => {
      const { data } = await api.get(`/transport-models/${id}`)
      return data
    },
    retry: false,
  })
}
