import { integrateBrandBy } from "../brands-api"
import { IntegrateBrandRequest } from "../types/integrate-brand-request"
import { useMutation } from "@tanstack/react-query"

export const useIntegrateBrandBy = () => {
  const { isPending, mutateAsync } = useMutation({
    mutationKey: ["integrate-brand-by"],
    mutationFn: async (request: IntegrateBrandRequest) => integrateBrandBy(request),
    retry: false,
  })

  return { isIntegrating: isPending, mutateAsync }
}
