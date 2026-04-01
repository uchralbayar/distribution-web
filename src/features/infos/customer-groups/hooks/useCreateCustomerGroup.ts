import { createCustomerGroup } from "../customer-groups-api"
import { useMutation } from "@tanstack/react-query"

export const useCreateCustomerGroup = () => {
  const { isPending, mutateAsync } = useMutation({
    mutationKey: ["create-customer-group"],
    mutationFn: createCustomerGroup,
    retry: false,
  })

  return { isCreating: isPending, createAsync: mutateAsync }
}
