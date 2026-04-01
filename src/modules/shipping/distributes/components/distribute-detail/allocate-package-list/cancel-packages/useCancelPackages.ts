import { CancelPackagesRequest } from "./cancel-packages-request"
import api from "@/lib/api"
import { DistributesRoutes } from "@/modules/shipping/distributes/api-routes"
import { useMutation } from "@tanstack/react-query"

const cancelPackagesAsync = async (id: string, request: CancelPackagesRequest) => {
  return await api.put(DistributesRoutes.cancelPackages(id), request)
}

export const useCancelPackages = (id: string, refetch: () => void) => {
  const { isPending, mutateAsync } = useMutation({
    mutationKey: ["distribute-cancel-packages", id],
    mutationFn: async (request: CancelPackagesRequest) => {
      await cancelPackagesAsync(id, request)
    },
    onSuccess: () => {
      refetch()
    },
    retry: false,
  })

  return { isPending, mutateAsync }
}
