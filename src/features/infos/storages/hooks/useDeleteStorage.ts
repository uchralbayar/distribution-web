"use client"

import { deleteStorage } from "../apis"
import { useMutation } from "@tanstack/react-query"

const useDeleteStorage = () => {
  const { isPending: isDeleting, mutateAsync } = useMutation({
    mutationKey: ["delete-storage"],
    mutationFn: async (id: string) => {
      return await deleteStorage(id)
    },
    retry: false,
  })

  return { isDeleting, mutateAsync }
}

export default useDeleteStorage
