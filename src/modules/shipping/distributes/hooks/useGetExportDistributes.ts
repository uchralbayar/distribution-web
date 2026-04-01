import { DistributesRoutes } from "../api-routes"
import {
  DistributeFilterParams,
  getDistributeFilterQuery,
} from "../components/distribute-list/distribute-filter/distribute-filter-schema"
import api from "@/lib/api"
import { useMutation } from "@tanstack/react-query"

const getExportDistributesAsync = async (query?: string) => {
  const response = await api.get(DistributesRoutes.getExport(query), { responseType: "blob" })
  return response
}

export const useGetExportDistributes = (params: DistributeFilterParams) => {
  const query = getDistributeFilterQuery(params, "api")

  const { data, isPending, error, mutateAsync } = useMutation({
    mutationKey: ["get-export-distributes", params],
    mutationFn: async () => {
      return await getExportDistributesAsync(query)
    },
    retry: false,
  })

  return { data, isLoading: isPending, error: error as any, mutateAsync }
}
