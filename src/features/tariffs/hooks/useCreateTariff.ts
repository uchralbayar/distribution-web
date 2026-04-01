"use client"

import { createTariff } from "../apis"
import { CreateTariffRequest } from "../types/create-tariff-request"
import { useMutation } from "@tanstack/react-query"

const useCreateTariff = () => {
  const { isPending: isCreating, mutateAsync } = useMutation({
    mutationKey: ["create-tariff"],
    mutationFn: async (request: CreateTariffRequest) => {
      return await createTariff(request)
    },
    retry: false,
  })

  return { isCreating, mutateAsync }
}

export default useCreateTariff
