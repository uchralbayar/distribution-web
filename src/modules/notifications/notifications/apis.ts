import { INotificationResponse } from "./types/INotificationResponse"
import api from "@/lib/api"

const URL = "/notifications"

const getNotifications = async () => {
  const { data } = await api.get(URL)
  return data as INotificationResponse[]
}

const readNotification = async (id: string) => {
  return await api.put(`${URL}/${id}/read`)
}

export { getNotifications, readNotification }
