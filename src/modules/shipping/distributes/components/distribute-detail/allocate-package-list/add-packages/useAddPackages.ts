import { AddPackagesRequest } from "./add-packages-request"
import api from "@/lib/api"
import { DistributesRoutes } from "@/modules/shipping/distributes/api-routes"
import { useMutation } from "@tanstack/react-query"

const addPackagesAsync = async (id: string, request: AddPackagesRequest) => {
  return await api.put(DistributesRoutes.addPackages(id), request)
}

export const useAddPackages = (id: string, refetch: () => void) => {
  const { isPending, mutateAsync } = useMutation({
    mutationKey: ["distribute-add-packages", id],
    mutationFn: async (request: AddPackagesRequest) => {
      await addPackagesAsync(id, request)
    },
    onSuccess: () => {
      refetch()
    },
    retry: false,
  })

  return { isPending, mutateAsync }
}
