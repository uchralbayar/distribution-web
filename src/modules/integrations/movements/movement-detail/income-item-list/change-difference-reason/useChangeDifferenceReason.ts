import { MovementsRoutes } from "../../../api-routes"
import { ChangeDifferenceReasonRequest } from "./change-difference-reason-form-schema"
import warehouseApi from "@/lib/warehouse-api"
import { useMutation } from "@tanstack/react-query"

const ChangeDifferenceReasonAsync = async (
  id: string,
  incomeItemId: string,
  request: ChangeDifferenceReasonRequest
) => {
  return await warehouseApi.put(MovementsRoutes.changeDifferenceReason(id, incomeItemId), request)
}

export const useChangeDifferenceReason = (id: string, incomeItemId: string) => {
  const { isPending, mutateAsync } = useMutation({
    mutationKey: ["change-difference-reason", id, incomeItemId],
    mutationFn: async (request: ChangeDifferenceReasonRequest) => {
      return await ChangeDifferenceReasonAsync(id, incomeItemId, request)
    },
    retry: false,
  })

  return { isPending, mutateAsync }
}
