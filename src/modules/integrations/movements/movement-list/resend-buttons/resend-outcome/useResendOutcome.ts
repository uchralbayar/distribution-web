import { MovementsRoutes } from "../../../api-routes"
import warehouseApi from "@/lib/warehouse-api"
import { useMutation } from "@tanstack/react-query"

const resendOutcomeAsync = async (id: string) => {
  return await warehouseApi.put(MovementsRoutes.resendOutcome(id))
}

export const useResendOutcome = (id: string) => {
  const { isPending, mutateAsync } = useMutation({
    mutationKey: ["resend-outcome", id],
    mutationFn: async () => await resendOutcomeAsync(id),
    retry: false,
  })

  return { isPending, mutateAsync }
}
