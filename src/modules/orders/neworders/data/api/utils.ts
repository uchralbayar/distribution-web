import { CreateOrderRequest } from "../contracts/CreateOrderRequest"
import { UpdateOrderRequest } from "../contracts/UpdateOrderRequest"
import { OrderType } from "../contracts/types/OrderType"

export function getOrderType(request: CreateOrderRequest | UpdateOrderRequest): OrderType {
  if ("customerName" in request) return "address"
  if ("customerId" in request) return "channel"
  if ("type" in request) return "movement"
  throw new Error("Unknown order type")
}
