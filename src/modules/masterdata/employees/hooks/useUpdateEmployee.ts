import { UpdateEmployeeRequest } from "../types/UpdateEmployeeRequest"
import api from "@/lib/api"
import { useMutation } from "@tanstack/react-query"

export function useUpdateEmployee(id: string) {
  return useMutation({
    mutationKey: ["update-employee", id],
    mutationFn: async (request: UpdateEmployeeRequest) => {
      await api.put(`/employees/${id}`, request)
    },
    retry: false,
  })
}
