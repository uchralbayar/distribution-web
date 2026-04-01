"use client"

import { updateRegion } from "../apis"
import { UpdateRegionType } from "../types/Requests/update-region-type"
import { useMutation } from "@tanstack/react-query"

const useUpdateRegion = (id: string) => {
  const { isPending: isUpdating, mutateAsync } = useMutation({
    mutationKey: ["update-region"],
    mutationFn: async (request: UpdateRegionType) => {
      return await updateRegion(id, request)
    },
    retry: false,
  })

  return { isUpdating, mutateAsync }
}

export default useUpdateRegion
