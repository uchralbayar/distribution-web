"use client"

import { updateTransport } from "../transports-api"
import { CreateOrUpdateTransportRequest } from "../types/create-or-update-transport-request"
import { useMutation } from "@tanstack/react-query"

export const useUpdateTransport = (id: string) => {
  const { isPending, mutateAsync } = useMutation({
    mutationKey: ["update-transport"],
    mutationFn: (request: CreateOrUpdateTransportRequest) => updateTransport(id, request),
    retry: false,
  })

  return { isPending, mutateAsync }
}
