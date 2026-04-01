import { getStoremans } from "../storemans-api"
import { useQuery } from "@tanstack/react-query"

export const useGetStoremans = () => {
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ["get-storemans"],
    queryFn: getStoremans,
    retry: false,
  })

  return { data: data!, isLoading, error: error as any, refetch }
}
