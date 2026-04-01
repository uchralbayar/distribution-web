import { DivisionsRoutes } from "../api-routes"
import { CreateDivisionRequest } from "./create-division-request"
import api from "@/lib/api"
import { useMutation } from "@tanstack/react-query"

const createDivisionAsync = async (request: CreateDivisionRequest) => {
  return await api.post(DivisionsRoutes.create, request)
}

export const useCreateDivision = () => {
  const { isPending, mutateAsync } = useMutation({
    mutationKey: ["create-division"],
    mutationFn: createDivisionAsync,
    retry: false,
  })

  return { isCreating: isPending, createAsync: mutateAsync }
}
