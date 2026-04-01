import { EmployeeFilterParams, getEmployeeFilterQuery } from "../components/employee-list/filters/schema"
import { getEmployeesAsync } from "../employees-api"
import { useQuery } from "@tanstack/react-query"

export const useGetEmployees = (params: EmployeeFilterParams) => {
  const query = getEmployeeFilterQuery(params)

  const { data, isLoading, error, refetch, isFetching } = useQuery({
    queryKey: ["get-employees", query],
    queryFn: () => getEmployeesAsync(query),
    retry: false,
  })

  return { data, isLoading: isLoading || isFetching, error: error as any, refetch }
}
