import { createOTP } from "../users-api"
import { useMutation } from "@tanstack/react-query"

export const useCreateOtp = (id: string) => {
  const { data, isPending, mutateAsync } = useMutation({
    mutationKey: [`create-otp`, id],
    mutationFn: () => createOTP(id),
    retry: false,
  })

  return { data, isPending, mutateAsync }
}
