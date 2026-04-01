import { EmployeeSummaryResponse } from "../types/EmployeeSummaryResponse"
import { GetEmployeesRequest } from "../types/GetEmployeesRequest"
import api from "@/lib/api"
import { PagedData } from "@/types/paged-data"
import { useQuery } from "@tanstack/react-query"

export function useGetEmployees(params: GetEmployeesRequest) {
  return useQuery({
    queryKey: ["employees", params],
    queryFn: async () => {
      const { data } = await api.get<PagedData<EmployeeSummaryResponse>>("/employees", { params })
      return data
    },
    retry: false,
  })
}
