import { CreateBrandRequest } from "../types/CreateBrandRequest"
import api from "@/lib/api"
import { useMutation } from "@tanstack/react-query"

export function useCreateBrand() {
  return useMutation({
    mutationKey: ["create-brand"],
    mutationFn: async (request: CreateBrandRequest) => {
      await api.post("/brands", request)
    },
    retry: false,
  })
}
