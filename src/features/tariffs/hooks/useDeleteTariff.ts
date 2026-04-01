"use client"

import { deleteTariff } from "../apis"
import { useMutation } from "@tanstack/react-query"

const useDeleteTariff = () => {
  const { isPending: isDeleting, mutateAsync } = useMutation({
    mutationKey: ["delete-tariff"],
    mutationFn: async (id: string) => {
      return await deleteTariff(id)
    },
    retry: false,
  })

  return { isDeleting, mutateAsync }
}

export default useDeleteTariff
