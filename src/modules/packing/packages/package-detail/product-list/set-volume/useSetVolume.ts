import { SetVolumeRequest } from "./set-volume-request"
import warehouseApi from "@/lib/warehouse-api"
import { PackagesRoutes } from "@/modules/packing/packages/api-routes"
import { useMutation } from "@tanstack/react-query"

const setVolumeAsync = async (id: string, packageId: string, request: SetVolumeRequest) => {
  return await warehouseApi.put(PackagesRoutes.setVolume(id, packageId), request)
}

export const useSetVolume = (id: string, packageId: string) => {
  const { isPending, mutateAsync } = useMutation({
    mutationKey: ["set-volume-package", id],
    mutationFn: async (request: SetVolumeRequest) => {
      return await setVolumeAsync(id, packageId, request)
    },
    retry: false,
  })

  return { isPending, mutateAsync }
}
