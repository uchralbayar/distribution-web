import { ContentResponse } from "../report-parameter-form/content-response"
import api from "@/lib/api"
import { useQuery } from "@tanstack/react-query"

const getEmptyContentAsync = async (endpoint: string): Promise<ContentResponse> => {
  const response = await api.get(`${endpoint}?is_empty=true`, { responseType: "blob" })

  const blob = new Blob([response.data], {
    type: response.headers["content-type"],
  })

  return {
    blob,
    contentType: blob.type,
    fileName: "empty-report.pdf",
  }
}

export const useGetEmptyContent = (endpoint: string) => {
  const { data, isLoading, error } = useQuery({
    queryKey: ["get-empty-content"],
    queryFn: async () => {
      return await getEmptyContentAsync(endpoint)
    },
  })

  return { data, isLoading, error: error as any }
}
