import { ICreateTransportOrderRequest } from "./types/Requests/ICreateTransportOrderRequest"
import { ITransportOrderCreateShipmentRequest } from "./types/Requests/ITransportOrderCreateShipmentRequest"
import { IUpdateTransportOrderRequest } from "./types/Requests/IUpdateTransportOrderRequest"
import { ITransportOrderResponse } from "./types/Responses/IOrderResponse"
import { PagedTransportOrderSummaries } from "./types/Responses/PagedTransportOrderSummaries"
import api from "@/lib/api"

const URL = "/transport-orders"

const getTransportOrders = async (
  beginDate: string,
  endDate: string,
  page: number,
  pageSize: number,
  weight?: number,
  volume?: number
) => {
  let query = `&beginDate=${beginDate}`
  query += `&endDate=${endDate}`
  query += `&weight=${weight ? weight : ""}`
  query += `&volume=${volume ? volume : ""}`
  query += `&page=${page}`
  query += `&pageSize=${pageSize}`

  const { data } = await api.get(`${URL}?${query}`)
  return data as PagedTransportOrderSummaries
}

const createTransportOrder = async (request: ICreateTransportOrderRequest) => {
  return await api.post(URL, request)
}

const getTransportOrderById = async (id: string) => {
  const { data } = await api.get(`${URL}/${id}`)
  return data as ITransportOrderResponse
}

const updateTransportOrder = async (id: string, request: IUpdateTransportOrderRequest) => {
  return await api.put(`${URL}/${id}`, request)
}

const deleteTransportOrder = async (id: string) => {
  return await api.delete(`${URL}/${id}`)
}

const cancelTransportOrder = async (id: string) => {
  return await api.put(`${URL}/${id}/cancel`)
}

const transportOrderCreateShipment = async (id: string, request: ITransportOrderCreateShipmentRequest) => {
  return await api.post(`${URL}/${id}/shipments`, request)
}

const deleteTransportOrderItem = async (id: string, shipmentId: string) => {
  return await api.delete(`${URL}/${id}/shipments/${shipmentId}`)
}

export {
  createTransportOrder,
  getTransportOrders,
  getTransportOrderById,
  updateTransportOrder,
  deleteTransportOrder,
  cancelTransportOrder,
  transportOrderCreateShipment,
  deleteTransportOrderItem,
}
