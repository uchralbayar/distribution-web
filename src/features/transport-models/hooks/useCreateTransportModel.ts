"use client"

import { createTransportModel } from "../transport-models-apis"
import { CreateOrUpdateTransportModel } from "../types/create-or-update-transport-model"
import { useMutation } from "@tanstack/react-query"

export const useCreateTransportModel = () => {
  const { isPending, mutateAsync } = useMutation({
    mutationKey: ["create-transport-model"],
    mutationFn: (request: CreateOrUpdateTransportModel) => createTransportModel(request),
    retry: false,
  })

  return { isPending, mutateAsync }
}
