"use client"

import { updateTariff } from "../apis"
import { UpdateTariffRequest } from "../types/update-tariff-request"
import { useMutation } from "@tanstack/react-query"

const useUpdateTariff = (id: string) => {
  const { isPending: isUpdating, mutateAsync } = useMutation({
    mutationKey: ["update-tariff", id],
    mutationFn: async (request: UpdateTariffRequest) => {
      return await updateTariff(id, request)
    },
    retry: false,
  })

  return { isUpdating, mutateAsync }
}

export default useUpdateTariff
