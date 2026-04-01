import { BaseOption } from "@/components/lookup"

export type LookupUserResponse = BaseOption & {
  email: string
  code: string
  firstName: string
  lastName: string
}
