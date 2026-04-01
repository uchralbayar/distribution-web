export type UpdateUserRequest = {
  name: string
  email: string
  employeeId: string | null
  roles: number[]
}
