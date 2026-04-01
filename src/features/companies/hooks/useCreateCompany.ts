"use client"

import { createCompany } from "../companies-apis"
import { useMutation } from "@tanstack/react-query"

export const useCreateCompany = () => {
  const { isPending, mutateAsync } = useMutation({
    mutationKey: ["create-company"],
    mutationFn: createCompany,
  })

  return { isPending, mutateAsync }
}
