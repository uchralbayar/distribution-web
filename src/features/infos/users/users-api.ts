import { IChangeAvatar } from "./types/change-avatar"
import { CreateOrUpdateUserRequest } from "./types/create-or-update-user-request"
import { UserListResponse } from "./types/user-list-response"
import { UserResponse } from "./types/user-response"
import { UsersRoutes } from "./users-routes"
import api from "@/lib/api"

const getUsers = async (isIncludeDeleted: boolean) => {
  const { data } = await api.get(UsersRoutes.get(isIncludeDeleted))
  return data as UserListResponse[]
}

const getUserById = async (id: string) => {
  const { data } = await api.get(UsersRoutes.getById(id))
  return data as UserResponse
}

const createUser = async (request: CreateOrUpdateUserRequest) => {
  return await api.post(UsersRoutes.create, request)
}

const updateUser = async (id: string, request: CreateOrUpdateUserRequest) => {
  return await api.put(UsersRoutes.update(id), request)
}

const deleteUser = async (id: string) => {
  return await api.delete(UsersRoutes.delete(id))
}

const restoreUser = async (id: string) => {
  return await api.put(UsersRoutes.restore(id))
}

const createOTP = async (id: string) => {
  const { data } = await api.post(UsersRoutes.createOtp(id))
  return data as string
}

const changeAvatar = async (request: IChangeAvatar) => {
  return await api.post(UsersRoutes.changeAvatar, request)
}

export { getUsers, getUserById, createUser, updateUser, deleteUser, restoreUser, changeAvatar, createOTP }
