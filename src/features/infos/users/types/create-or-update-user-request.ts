export type CreateOrUpdateUserRequest = {
  name: string
  email: string
  employeeId?: string
  roles: number[]
}
