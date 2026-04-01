import { DistributesRoutes } from "../api-routes"
import { DistributeResponse } from "../components/distribute-detail/distribute-schema"
import api from "@/lib/api"
import { useQuery } from "@tanstack/react-query"

const getDistributeByIdAsync = async (id: string) => {
  const { data } = await api.get<DistributeResponse>(DistributesRoutes.getById(id))
  return data
}

export const useGetDistributeById = (id: string) => {
  const { data, isLoading, isFetching, error, refetch } = useQuery({
    queryKey: ["distributes", id],
    queryFn: async () => await getDistributeByIdAsync(id),
    retry: false,
  })

  return { data, isLoading: isLoading || isFetching, error: error as any, refetch }
}
