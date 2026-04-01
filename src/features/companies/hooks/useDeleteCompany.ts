"use client"

import { deleteCompany } from "../companies-apis"
import { useMutation } from "@tanstack/react-query"

export const useDeleteCompany = (id: string) => {
  const { isPending, mutateAsync } = useMutation({
    mutationKey: ["delete-company", id],
    mutationFn: async () => deleteCompany(id),
    retry: false,
  })

  return { isPending, mutateAsync }
}
