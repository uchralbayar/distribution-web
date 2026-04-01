export type RoleType = {
  id: number
  name: string
  description: string
  permissions: {
    id: number
    name: string
    description: string
  }[]
}
