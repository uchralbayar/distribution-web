"use client"

import { createStorage } from "../apis"
import { ICreateStorage } from "../types/create-storage"
import { useMutation } from "@tanstack/react-query"

const useCreateStorage = () => {
  const { isPending: isCreating, mutateAsync } = useMutation({
    mutationKey: ["create-storage"],
    mutationFn: async (request: ICreateStorage) => {
      return await createStorage(request)
    },
    retry: false,
  })

  return { isCreating, mutateAsync }
}

export default useCreateStorage
