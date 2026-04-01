import axios from "axios"
import { getSession } from "next-auth/react"
import qs from "qs"

const warehouseApi = axios.create({
  baseURL: process.env.NEXT_PUBLIC_WAREHOUSE_API,
  headers: { "Content-Type": "application/json" },
  paramsSerializer: {
    serialize: (params) => qs.stringify(params, { arrayFormat: "repeat" }),
  },
})

warehouseApi.interceptors.request.use(
  async (config) => {
    const session = await getSession()
    if (session?.accesstoken) {
      config.headers["Authorization"] = `bearer ${session.accesstoken}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

warehouseApi.interceptors.response.use(
  (value) => value,
  (error) => {
    console.log(error.response, "warehouse-api error response")
    if (error.response?.status === 401) {
      error.message = "Таны хандах эрх дууссан байна!"
    }

    if (error.response?.status === 403) {
      error.message = "Таны эрх хүрэхгүй байна!"
    }

    return Promise.reject(error)
  }
)

export default warehouseApi
