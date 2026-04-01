"use client"

import { createRegion } from "../apis"
import { CreateRegionType } from "../types/Requests/create-region-type"
import { useMutation } from "@tanstack/react-query"

const useCreateRegion = () => {
  const { isPending: isCreating, mutateAsync } = useMutation({
    mutationKey: ["create-region"],
    mutationFn: async (request: CreateRegionType) => {
      return await createRegion(request)
    },
    retry: false,
  })

  return { isCreating, mutateAsync }
}

export default useCreateRegion
