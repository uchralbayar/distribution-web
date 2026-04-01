import { ReportsRoutes } from "../api-routes"
import { ReportDetailResponse } from "./report-detail-schema"
import api from "@/lib/api"
import { useQuery } from "@tanstack/react-query"

const getReportByIdAsync = async (id: string) => {
  const { data } = await api.get<ReportDetailResponse>(ReportsRoutes.getById(id))
  return data
}

export const useGetReportById = (id: string) => {
  const { data, isLoading, error, refetch, isFetching } = useQuery({
    queryKey: ["get-report-by-id"],
    queryFn: async () => {
      return await getReportByIdAsync(id)
    },
    retry: false,
  })

  return { data, isLoading: isLoading || isFetching, error: error as any, refetch }
}
