import { CalculationsRoutes } from "../../../api-routes"
import { SetTariffRequest } from "./set-tariff-request"
import api from "@/lib/api"
import { useMutation } from "@tanstack/react-query"

const setTariffAsync = async (
  id: string,
  distributeId: string,
  packageId: string,
  request: SetTariffRequest
) => {
  return await api.put(CalculationsRoutes.setTariff(id, distributeId, packageId), request)
}

export const useSetTariff = (id: string, distributeId: string, packageId: string) => {
  const { isPending, mutateAsync } = useMutation({
    mutationKey: ["set-tariff-package", id],
    mutationFn: async (request: SetTariffRequest) => {
      return await setTariffAsync(id, distributeId, packageId, request)
    },
    retry: false,
  })

  return { isPending, mutateAsync }
}
