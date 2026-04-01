export type CreateStorageRequest = {
  code: string
  name: string
  divisionId: string
  resource1: string | null
  resource2: string | null
  resource3: string | null
  cannotBeUsedAsMovementSource: boolean
  isActive: boolean
}
