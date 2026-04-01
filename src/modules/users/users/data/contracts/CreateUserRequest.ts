export type CreateUserRequest = {
  name: string
  email: string
  employeeId: string | null
  roles: number[]
}
