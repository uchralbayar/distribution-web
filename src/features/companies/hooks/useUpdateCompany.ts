"use client"

import { updateCompany } from "../companies-apis"
import { CreateOrUpdateCompanyRequest } from "../types/create-or-update-company"
import { useMutation } from "@tanstack/react-query"

export const useUpdateCompany = (id: string) => {
  const { isPending, mutateAsync } = useMutation({
    mutationKey: ["update-user"],
    mutationFn: (request: CreateOrUpdateCompanyRequest) => updateCompany(id, request),
    retry: false,
  })

  return { isPending, mutateAsync }
}
