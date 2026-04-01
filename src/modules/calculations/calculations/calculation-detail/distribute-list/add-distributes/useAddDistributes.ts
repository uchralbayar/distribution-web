import { CalculationsRoutes } from "../../../api-routes"
import { AddDistributesRequest } from "./add-distributes-request"
import api from "@/lib/api"
import { useMutation } from "@tanstack/react-query"

const addDistributesAsync = async (id: string, request: AddDistributesRequest) => {
  return await api.put(CalculationsRoutes.addDistributes(id), request)
}

export const useAddDistributes = (id: string, refetch: () => void) => {
  const { isPending, mutateAsync } = useMutation({
    mutationKey: ["calculation-add-distributes", id],
    mutationFn: async (request: AddDistributesRequest) => {
      await addDistributesAsync(id, request)
    },
    onSuccess: () => {
      refetch()
    },
    retry: false,
  })

  return { isPending, mutateAsync }
}
