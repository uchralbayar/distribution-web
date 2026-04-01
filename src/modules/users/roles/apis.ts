import { RoleSummaryType } from "./types/role-summary-type"
import { RoleType } from "./types/role-type"
import api from "@/lib/api"

const URL = "/roles"

const getRoles = async () => {
  const { data } = await api.get(URL)
  return data as RoleSummaryType[]
}

const getRoleById = async (id: string) => {
  const { data } = await api.get(`${URL}/${id}`)
  return data as RoleType
}

export { getRoles, getRoleById }
