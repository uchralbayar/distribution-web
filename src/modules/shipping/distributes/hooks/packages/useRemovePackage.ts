import api from "@/lib/api"
import { DistributesRoutes } from "@/modules/shipping/distributes/api-routes"
import { useMutation } from "@tanstack/react-query"

const removePackageAsync = async (distributeId: string, packageId: string) => {
  const { data } = await api.delete(DistributesRoutes.removePackage(distributeId, packageId))
  return data
}

export const useRemovePackage = (distributeId: string, packageId: string) => {
  const { isPending, mutateAsync } = useMutation({
    mutationKey: ["remove-package", distributeId, packageId],
    mutationFn: async () => {
      return await removePackageAsync(distributeId, packageId)
    },
    retry: false,
  })

  return { isRemoving: isPending, removeAsync: mutateAsync }
}
