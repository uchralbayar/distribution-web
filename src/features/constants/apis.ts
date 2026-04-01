import { IConstantResponse } from "./types/IConstantResponse"
import api from "@/lib/api"

const URL = "/constants"
const customersModuleURL = "/customers/constants"

const getConstants = async (type: string) => {
  const { data } = await api.get(`${URL}/${type}`)
  return data as IConstantResponse[]
}

const getCustomerTypes = async () => {
  const { data } = await api.get(`${URL}/customer-types`)
  return data as IConstantResponse[]
}

const getEmployeeTypes = async () => {
  const { data } = await api.get(`${URL}/employee-types`)
  return data as IConstantResponse[]
}

const getOrderStatuses = async () => {
  const { data } = await api.get(`${URL}/order-statuses`)
  return data as IConstantResponse[]
}

const getOrderItemStatuses = async () => {
  const { data } = await api.get(`${URL}/orderItemStatus`)
  return data as IConstantResponse[]
}

const getOrderTypes = async () => {
  const { data } = await api.get(`${URL}/order-types`)
  return data as IConstantResponse[]
}

const getTariffTypes = async () => {
  const { data } = await api.get(`${URL}/tariff-types`)
  return data as IConstantResponse[]
}

const getPriorities = async () => {
  const { data } = await api.get(`${URL}/priority`)
  return data as IConstantResponse[]
}

const getReturnReasonTypes = async () => {
  const { data } = await api.get(`${URL}/returnChangedReasonType`)
  return data as IConstantResponse[]
}

const getShipmentStatuses = async () => {
  const { data } = await api.get(`${URL}/shipment-status`)
  return data as IConstantResponse[]
}

const getShipmentTypes = async () => {
  const { data } = await api.get(`${URL}/shipmentType`)
  return data as IConstantResponse[]
}

const getSaleTypes = async () => {
  const { data } = await api.get(`${URL}/sale-types`)
  return data as IConstantResponse[]
}

const getPreparedCommentTypes = async () => {
  const { data } = await api.get(`${URL}/prepared-comment-types`)
  return data as IConstantResponse[]
}

const getLocationTypes = async () => {
  const { data } = await api.get(`${URL}/location-object-types`)
  return data as IConstantResponse[]
}

export {
  getConstants,
  getCustomerTypes,
  getEmployeeTypes,
  getOrderStatuses,
  getOrderItemStatuses,
  getOrderTypes,
  getTariffTypes,
  getPriorities,
  getReturnReasonTypes,
  getShipmentStatuses,
  getShipmentTypes,
  getSaleTypes,
  getPreparedCommentTypes,
  getLocationTypes,
}
