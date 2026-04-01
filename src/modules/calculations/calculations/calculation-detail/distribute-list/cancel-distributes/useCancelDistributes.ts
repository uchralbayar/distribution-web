import { CalculationsRoutes } from "../../../api-routes"
import { CancelDistributesRequest } from "./cancel-distributes-request"
import api from "@/lib/api"
import { useMutation } from "@tanstack/react-query"

const cancelDistributesAsync = async (id: string, request: CancelDistributesRequest) => {
  return await api.put(CalculationsRoutes.cancelDistributes(id), request)
}

export const useCancelDistrutes = (id: string, refetch: () => void) => {
  const { isPending, mutateAsync } = useMutation({
    mutationKey: ["calculation-cancel-distributes", id],
    mutationFn: async (request: CancelDistributesRequest) => {
      await cancelDistributesAsync(id, request)
    },
    onSuccess: () => {
      refetch()
    },
    retry: false,
  })

  return { isPending, mutateAsync }
}
