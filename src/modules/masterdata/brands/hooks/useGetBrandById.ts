import api from "@/lib/api"
import { useQuery } from "@tanstack/react-query"

export function useGetBrandById(id: string) {
  return useQuery({
    queryKey: ["brands", id],
    queryFn: async () => {
      const { data } = await api.get(`/brands/${id}`)
      return data
    },
    retry: false,
  })
}
