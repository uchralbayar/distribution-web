import axios from "axios"
import { getSession } from "next-auth/react"
import qs from "qs"

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL,
  headers: { "Content-Type": "application/json" },
  paramsSerializer: {
    serialize: (params) => qs.stringify(params, { arrayFormat: "repeat" }),
  },
})

api.interceptors.request.use(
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

api.interceptors.response.use(
  (value) => value,
  (error) => {
    if (error.response?.status === 401) {
      error.message = "Таны хандах эрх дууссан байна!"
    }

    if (error.response?.status === 403) {
      error.message = "Таны эрх хүрэхгүй байна!"
    }

    return Promise.reject(error)
  }
)

export default api
