"use client"

import { deleteRegion } from "../apis"
import { useMutation } from "@tanstack/react-query"

const useDeleteRegion = () => {
  const { isPending: isDeleting, mutateAsync } = useMutation({
    mutationKey: ["delete-region"],
    mutationFn: async (id: string) => {
      return await deleteRegion(id)
    },
    retry: false,
  })

  return { isDeleting, mutateAsync }
}

export default useDeleteRegion
