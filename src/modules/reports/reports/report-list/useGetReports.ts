import { ReportsRoutes } from "../api-routes"
import { ReportResponse } from "./report-schema"
import api from "@/lib/api"
import { useQuery } from "@tanstack/react-query"

const getReportsAsync = async () => {
  const { data } = await api.get<ReportResponse[]>(ReportsRoutes.get())
  return data
}

export const useGetReports = () => {
  const { data, isLoading, error, refetch, isFetching } = useQuery({
    queryKey: ["get-reports"],
    queryFn: async () => {
      return await getReportsAsync()
    },
    retry: false,
  })

  return { data, isLoading: isLoading || isFetching, error: error as any, refetch }
}
