import { OrderResponse } from "./order-schema"
import { Row } from "@tanstack/react-table"

const toLocationSorting = (rowA: Row<OrderResponse>, rowB: Row<OrderResponse>, columnId: any): number => {
  const value = (order: OrderResponse) => {
    return `${order.customerName ?? ""} ${order.customerPhones} ${order.customerAddress}`
  }

  const a = value(rowA.original)
  const b = value(rowB.original)

  if (a === b) return 0

  return a > b ? 1 : -1
}

export default toLocationSorting
