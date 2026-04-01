"use client"

import { createTransport } from "../transports-api"
import { useMutation } from "@tanstack/react-query"

export const useCreateTransport = () => {
  const { isPending, mutateAsync } = useMutation({
    mutationKey: ["create-transport"],
    mutationFn: createTransport,
    retry: false,
  })

  return { isPending, mutateAsync }
}
