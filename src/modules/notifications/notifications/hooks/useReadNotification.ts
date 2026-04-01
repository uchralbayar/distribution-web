"use client"

import { readNotification } from "../apis"
import { useMutation } from "@tanstack/react-query"

const useReadNotification = (id: string) => {
  const { isPending: isLoading, mutateAsync } = useMutation({
    mutationKey: [`read-notification-${id}`],
    mutationFn: async () => {
      return await readNotification(id)
    },
    retry: false,
  })

  return { isReading: isLoading, mutateAsync }
}

export default useReadNotification
