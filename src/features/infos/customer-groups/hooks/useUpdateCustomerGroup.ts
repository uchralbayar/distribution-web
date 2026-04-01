import { updateCustomerGroup } from "../customer-groups-api"
import { CreateOrUpdateCustomerGroupRequest } from "../types/create-or-update-customer-group-request"
import { useMutation } from "@tanstack/react-query"

export const useUpdateCustomerGroup = (id: string) => {
  const { isPending, mutateAsync } = useMutation({
    mutationKey: ["update-customer-group", id],
    mutationFn: (request: CreateOrUpdateCustomerGroupRequest) => updateCustomerGroup(id, request),
    retry: false,
  })

  return { isUpdating: isPending, updateAsync: mutateAsync }
}
