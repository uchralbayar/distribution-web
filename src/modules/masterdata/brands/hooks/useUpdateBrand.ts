import { CreateBrandRequest } from "../types/CreateBrandRequest"
import api from "@/lib/api"
import { useMutation } from "@tanstack/react-query"

export function useUpdateBrand(id: string) {
  return useMutation({
    mutationKey: ["update-brand", id],
    mutationFn: async (request: CreateBrandRequest) => {
      await api.put(`/brands/${id}`, request)
    },
    retry: false,
  })
}
