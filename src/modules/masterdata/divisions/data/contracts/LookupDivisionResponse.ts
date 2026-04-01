import { BaseOption } from "@/components/lookup"

export type LookupDivisionResponse = BaseOption & {
  code: string
  name: string
  companyCode: string
  companyName: string
}
