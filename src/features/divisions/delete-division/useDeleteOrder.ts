import { DivisionsRoutes } from "../api-routes"
import api from "@/lib/api"
import { useMutation } from "@tanstack/react-query"

const deleteDivisionAsync = async (id: string) => {
  return await api.delete(DivisionsRoutes.delete(id))
}

export const useDeleteDivision = (id: string) => {
  const { isPending, mutateAsync } = useMutation({
    mutationKey: ["delete-division", id],
    mutationFn: async () => await deleteDivisionAsync(id),
    retry: false,
  })

  return { isDeleting: isPending, deleteAsync: mutateAsync }
}
