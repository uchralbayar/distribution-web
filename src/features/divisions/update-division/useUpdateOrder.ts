import { DivisionsRoutes } from "../api-routes"
import { UpdateDivisionRequest } from "./update-division-request"
import api from "@/lib/api"
import { useMutation } from "@tanstack/react-query"

const updateDivisionAsync = async (id: string, request: UpdateDivisionRequest) => {
  return await api.put(DivisionsRoutes.update(id), request)
}

export const useUpdateDivision = (id: string) => {
  const { isPending, mutateAsync } = useMutation({
    mutationKey: ["update-division", id],
    mutationFn: async (request: UpdateDivisionRequest) => await updateDivisionAsync(id, request),
    retry: false,
  })

  return { isUpdating: isPending, updateAsync: mutateAsync }
}
