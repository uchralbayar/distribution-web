"use client"

import { changePassword } from "../apis"
import { ChangePasswordFormData } from "../components/ChangePassword/ChangePasswordSchema"
import { useMutation } from "@tanstack/react-query"

const useChangePassword = () => {
  const { isPending: isChanging, mutateAsync } = useMutation({
    mutationKey: ["change-password"],
    mutationFn: async (request: ChangePasswordFormData) => {
      return await changePassword(request)
    },
  })

  return { isChanging, mutateAsync }
}

export default useChangePassword
