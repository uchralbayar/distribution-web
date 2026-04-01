import { DivisionsApi } from "../../api"
import { keys } from "./keys"
import { useQuery } from "@tanstack/react-query"

export function useGetDivisionById(id: string, enabled?: boolean) {
  return useQuery({
    queryKey: keys.detail(id),
    queryFn: async () => await DivisionsApi.getById(id),
    enabled,
    staleTime: 60_000,
    retry: false,
  })
}
