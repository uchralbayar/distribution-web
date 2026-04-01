import { OrderType } from "../contracts/types/OrderType"

const baseUrl = "/orders"

export const routes = {
  get: () => baseUrl,
  getById: (id: string) => `${baseUrl}/${id}`,
  create: (type: OrderType) => `${baseUrl}/${type}`,
  update: (id: string, type: OrderType) => `${baseUrl}/${type}/${id}`,
  delete: (id: string) => `${baseUrl}/${id}/delete`,
  restore: (id: string) => `${baseUrl}/${id}/restore`,
}
