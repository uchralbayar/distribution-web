import { OutboundDeliveriesRoutes } from "../../../api-routes"
import warehouseApi from "@/lib/warehouse-api"
import { useMutation } from "@tanstack/react-query"

const resendToSapAsync = async (id: string) => {
  return await warehouseApi.put(OutboundDeliveriesRoutes.resend(id))
}

export const useResendToSap = (id: string) => {
  const { isPending, mutateAsync } = useMutation({
    mutationKey: ["resend-outbound-delivery-to-sap", id],
    mutationFn: async () => await resendToSapAsync(id),
    retry: false,
  })

  return { isPending, mutateAsync }
}
