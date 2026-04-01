import api from "@/lib/api"
import { DistributesRoutes } from "@/modules/shipping/distributes/api-routes"
import { useMutation } from "@tanstack/react-query"

const addPackageAsync = async (distributeId: string, packageId: string) => {
  const { data } = await api.post(DistributesRoutes.addPackage(distributeId), packageId)
  return data
}

export const useAddPackage = (distributeId: string, packageId: string) => {
  const { isPending, mutateAsync } = useMutation({
    mutationKey: ["add-package", distributeId, packageId],
    mutationFn: async () => {
      return await addPackageAsync(distributeId, packageId)
    },
    retry: false,
  })

  return { isAdding: isPending, addAsync: mutateAsync }
}
