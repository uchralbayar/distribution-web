"use client"

import { deleteTransportModel } from "../transport-models-apis"
import { useMutation } from "@tanstack/react-query"

export const useDeleteTransportModel = (id: string) => {
  const { isPending, mutateAsync } = useMutation({
    mutationKey: ["delete-transport-model", id],
    mutationFn: async () => deleteTransportModel(id),
    retry: false,
  })

  return { isPending, mutateAsync }
}
