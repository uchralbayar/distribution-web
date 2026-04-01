import { IAddRefundItemRequest } from "./types/Requests/IAddRefundItemRequest"
import { ICreateRefundRequest } from "./types/Requests/ICreateRefundRequest"
import { IUpdateRefundItemRequest } from "./types/Requests/IUpdateRefundItemRequest"
import { IUpdateRefundRequest } from "./types/Requests/IUpdateRefundRequest"
import { IRefundItemResponse } from "./types/Responses/IRefundItemResponse"
import { IRefundResponse } from "./types/Responses/IRefundResponse"
import { IRefundSummaryResponse } from "./types/Responses/RefundSummaryResponse"
import api from "@/lib/api"

const URL = "/refunds"

const getRefunds = async (beginDate: string, endDate: string) => {
  const { data } = await api.get(`${URL}?beginDate=${beginDate}&endDate=${endDate}`)
  return data as IRefundSummaryResponse[]
}

const createRefund = async (request: ICreateRefundRequest) => {
  return await api.post(URL, request)
}

const getRefundById = async (id: string) => {
  const { data } = await api.get(`${URL}/${id}`)
  return data as IRefundResponse
}

const updateRefund = async (id: string, request: IUpdateRefundRequest) => {
  return await api.put(`${URL}/${id}`, request)
}

const deleteRefund = async (id: string) => {
  return await api.delete(`${URL}/${id}`)
}

const addRefundItem = async (id: string, request: IAddRefundItemRequest) => {
  return await api.post(`${URL}/${id}/items`, request)
}

const getRefundItemById = async (id: string, itemId: string) => {
  const { data } = await api.get(`${URL}/${id}/items/${itemId}`)
  return data as IRefundItemResponse
}

const updateRefundItem = async (id: string, itemId: string, request: IUpdateRefundItemRequest) => {
  return await api.put(`${URL}/${id}/items/${itemId}`, request)
}

const removeRefundItem = async (id: string, itemId: string) => {
  return await api.delete(`${URL}/${id}/items/${itemId}`)
}

const getRefundsByShipment = async (shipmentId: string) => {
  const { data } = await api.get(`${URL}/by-shipment/${shipmentId}`)
  return data as IRefundSummaryResponse[]
}

const changeWarehouse = async (id: string, itemId: string, warehouseId: string) => {
  return await api.put(`${URL}/${id}/items/${itemId}/change-warehouse/${warehouseId}`)
}

const toWarehouseAllocated = async (id: string) => {
  return await api.put(`${URL}/${id}/to-warehouse-allocated`)
}

const cancelWarehouseAllocated = async (id: string) => {
  return await api.put(`${URL}/${id}/cancel-warehouse-allocated`)
}

const changeWarehouseToSelectedItems = async (id: string, itemIds: string[], warehouseId: string) => {
  return await api.put(`${URL}/${id}/items/change-warehouse/${warehouseId}`, itemIds)
}

export {
  getRefunds,
  createRefund,
  getRefundById,
  updateRefund,
  deleteRefund,
  addRefundItem,
  getRefundItemById,
  updateRefundItem,
  removeRefundItem,
  getRefundsByShipment,
  changeWarehouse,
  toWarehouseAllocated,
  cancelWarehouseAllocated,
  changeWarehouseToSelectedItems,
}
