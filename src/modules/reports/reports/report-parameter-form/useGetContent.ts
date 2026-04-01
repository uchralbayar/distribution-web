import { ContentResponse } from "./content-response"
// import api from "@/lib/api"
import { excelFileName } from "@/lib/utils"
import warehouseApi from "@/lib/warehouse-api"
import { useMutation } from "@tanstack/react-query"

const getContentAsync = async (endpoint: string, query: string): Promise<ContentResponse> => {
  const response = await warehouseApi.get(`${endpoint}${query ? `?${query}` : ""}`, { responseType: "blob" })

  const blob = new Blob([response.data], {
    type: response.headers["content-type"],
  })

  const fileName = excelFileName(response.headers["content-disposition"], "report.xlsx")

  return {
    blob,
    contentType: blob.type,
    fileName,
  }
}

export const useGetContent = (endpoint: string) => {
  const { data, isPending, mutateAsync } = useMutation({
    mutationKey: ["get-content"],
    mutationFn: async ({ query }: { query: string }) => {
      return await getContentAsync(endpoint, query)
    },
  })

  return { data, isPending, mutateAsync }
}
