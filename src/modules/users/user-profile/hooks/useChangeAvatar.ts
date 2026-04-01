"use client"

import { changeAvatar } from "../apis"
import { useMutation } from "@tanstack/react-query"

const useChangeAvatar = () => {
  const { isPending: isChanging, mutateAsync } = useMutation({
    mutationKey: ["change-avatar"],
    mutationFn: async (avatarUrl?: string) => {
      return await changeAvatar(avatarUrl)
    },
  })

  return { isChanging, mutateAsync }
}

export default useChangeAvatar
