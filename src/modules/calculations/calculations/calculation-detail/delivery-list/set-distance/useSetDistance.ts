import { CalculationsRoutes } from "../../../api-routes"
import { SetDistanceRequest } from "./set-distanse-request"
import api from "@/lib/api"
import { useMutation } from "@tanstack/react-query"

const setDistanceAsync = async (
  id: string,
  distributeId: string,
  deliveryId: string,
  request: SetDistanceRequest
) => {
  return await api.put(CalculationsRoutes.setDistance(id, distributeId, deliveryId), request)
}

export const useSetDistance = (id: string, distributeId: string, deliveryId: string) => {
  const { isPending, mutateAsync } = useMutation({
    mutationKey: ["set-distance-delivery", id],
    mutationFn: async (request: SetDistanceRequest) => {
      return await setDistanceAsync(id, distributeId, deliveryId, request)
    },
    retry: false,
  })

  return { isPending, mutateAsync }
}
