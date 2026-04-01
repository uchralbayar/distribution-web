"use client"

import { updateTransportModel } from "../transport-models-apis"
import { CreateOrUpdateTransportModel } from "../types/create-or-update-transport-model"
import { useMutation } from "@tanstack/react-query"

export const useUpdateTransportModel = (id: string) => {
  const { isPending, mutateAsync } = useMutation({
    mutationKey: ["update-transport-model"],
    mutationFn: (request: CreateOrUpdateTransportModel) => updateTransportModel(id, request),
    retry: false,
  })

  return { isPending, mutateAsync }
}
