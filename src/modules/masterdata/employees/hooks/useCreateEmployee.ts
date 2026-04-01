import { CreateEmployeeRequest } from "../types/CreateEmployeeRequest"
import api from "@/lib/api"
import { useMutation } from "@tanstack/react-query"

export function useCreateEmployee() {
  return useMutation({
    mutationKey: ["create-employee"],
    mutationFn: async (request: CreateEmployeeRequest) => {
      await api.post("/employees", request)
    },
    retry: false,
  })
}
