import { ResetPasswordFormData } from "./components/ResetPassword/ResetPasswordSchema"
import api from "@/lib/api"

const forgotPassword = async (email: string) => {
  await api.post(`/auth/forgot-password`, { email })
}

const resetPassword = async (data: ResetPasswordFormData) => {
  return await api.post(`/users/reset-password`, data)
}

export { forgotPassword, resetPassword }
