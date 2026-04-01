import { DeliveriesRoutes } from "../api-routes"
import api from "@/lib/api"
import { useQuery } from "@tanstack/react-query"

export const getDeliveryByVerifyCodeAsync = async (id: string) => {
  const { data } = await api.get<string>(DeliveriesRoutes.getByVerifyCode(id))
  return data
}
