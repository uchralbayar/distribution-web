import { ChangePasswordFormData } from "./components/ChangePassword/ChangePasswordSchema"
import api from "@/lib/api"

const URL = "/users"

const changePassword = async (data: ChangePasswordFormData) => {
  return await api.post(`${URL}/change-password`, data)
}

const changeAvatar = async (avatarUrl?: string) => {
  return await api.post(`${URL}/change-avatar`, { avatarUrl })
}

export { changePassword, changeAvatar }
