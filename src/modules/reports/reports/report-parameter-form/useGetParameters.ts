import { ReportsRoutes } from "../api-routes"
import { ParameterResponse } from "./report-schema"
import api from "@/lib/api"
import { useQuery } from "@tanstack/react-query"

const getParametersAsync = async () => {
  const { data } = await api.get<ParameterResponse[]>(ReportsRoutes.getParameter())
  return data
}

export const useGetParameters = () => {
  const { data, isLoading, error, refetch, isFetching } = useQuery({
    queryKey: ["get-parameters"],
    queryFn: async () => {
      return await getParametersAsync()
    },
    retry: false,
  })

  return { data, isLoading: isLoading || isFetching, error: error as any, refetch }
}
