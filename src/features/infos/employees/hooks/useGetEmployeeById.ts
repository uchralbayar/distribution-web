import { getEmployeeByIdAsync } from "../employees-api"
import { useQuery } from "@tanstack/react-query"

export const useGetEmployeeById = (id: string) => {
  const { data, isLoading, isFetching, error, refetch } = useQuery({
    queryKey: ["get-employee-by-id", id],
    queryFn: () => getEmployeeByIdAsync(id),
    retry: false,
  })

  return { data, isLoading: isLoading || isFetching, error: error as any, refetch }
}
