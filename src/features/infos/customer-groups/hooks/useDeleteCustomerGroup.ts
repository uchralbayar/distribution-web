import { deleteCustomerGroup } from "../customer-groups-api"
import { useMutation } from "@tanstack/react-query"

export const useDeleteCustomerGroup = (id: string) => {
  const { isPending, mutateAsync } = useMutation({
    mutationKey: ["delete-customer-group", id],
    mutationFn: () => deleteCustomerGroup(id),
    retry: false,
  })

  return { isPending, mutateAsync }
}
