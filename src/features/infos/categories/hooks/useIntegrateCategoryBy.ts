import { integrateCategoryBy } from "../categories-api"
import { IntegrateCategoryRequest } from "../types/integrate-category-request copy"
import { useMutation } from "@tanstack/react-query"

export const useIntegrateCategoryBy = () => {
  const { isPending, mutateAsync } = useMutation({
    mutationKey: ["integrate-Category-by"],
    mutationFn: async (request: IntegrateCategoryRequest) => integrateCategoryBy(request),
    retry: false,
  })

  return { isIntegrating: isPending, mutateAsync }
}
