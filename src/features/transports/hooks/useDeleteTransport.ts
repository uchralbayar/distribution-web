"use client"

import { deleteTransport } from "../transports-api"
import { useMutation } from "@tanstack/react-query"

export const useDeleteTransport = (id: string) => {
  const { isPending, mutateAsync } = useMutation({
    mutationKey: ["delete-transport", id],
    mutationFn: async () => deleteTransport(id),
    retry: false,
  })

  return { isPending, mutateAsync }
}
