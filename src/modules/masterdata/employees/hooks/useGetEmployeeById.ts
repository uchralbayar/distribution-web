import { EmployeeResponse } from "../types/EmployeeResponse"
import api from "@/lib/api"
import { useQuery } from "@tanstack/react-query"

export function useGetEmployeeById(id: string) {
  return useQuery({
    queryKey: ["employees", id],
    queryFn: async () => {
      const { data } = await api.get<EmployeeResponse>(`/employees/${id}`)
      return data
    },
    retry: false,
  })
}
