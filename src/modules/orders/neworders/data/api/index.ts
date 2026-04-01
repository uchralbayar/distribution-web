import { CreateOrderRequest } from "../contracts/CreateOrderRequest"
import { DeleteOrderRequest } from "../contracts/DeleteOrderRequest"
import { GetOrdersRequest } from "../contracts/GetOrdersRequest"
import { OrderResponse } from "../contracts/OrderResponse"
import { OrderSummaryResponse } from "../contracts/OrderSummaryResponse"
import { UpdateOrderRequest } from "../contracts/UpdateOrderRequest"
import { routes } from "./routes"
import { getOrderType } from "./utils"
import api from "@/lib/api"
import { PagedData } from "@/types/paged-data"

export const OrdersApi = {
  // crud
  get: async (request: GetOrdersRequest) => {
    const { data } = await api.get<PagedData<OrderSummaryResponse>>(routes.get(), {
      params: request,
    })
    return data
  },

  getById: async (id: string) => {
    const { data } = await api.get<OrderResponse>(routes.getById(id))
    return data
  },

  create: async (request: CreateOrderRequest) => {
    const type = getOrderType(request)
    return await api.post(routes.create(type), request)
  },

  update: async (id: string, request: UpdateOrderRequest) => {
    const type = getOrderType(request)
    return await api.put(routes.update(id, type), request)
  },

  delete: async (id: string, request: DeleteOrderRequest) => await api.put(routes.delete(id), request),

  restore: async (id: string) => await api.put(routes.restore(id)),
}
