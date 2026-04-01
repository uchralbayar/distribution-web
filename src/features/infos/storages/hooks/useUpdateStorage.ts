"use client"

import { updateStorage } from "../apis"
import { IUpdateStorage } from "../types/update-storage"
import { useMutation } from "@tanstack/react-query"

const useUpdateStorage = () => {
  const { isPending: isUpdating, mutateAsync } = useMutation({
    mutationKey: ["update-storage"],
    mutationFn: async ({ id, request }: { id: string; request: IUpdateStorage }) => {
      return await updateStorage(id, request)
    },
    retry: false,
  })

  return { isUpdating, mutateAsync }
}

export default useUpdateStorage
