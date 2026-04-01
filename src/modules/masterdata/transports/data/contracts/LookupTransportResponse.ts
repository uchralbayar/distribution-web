import { BaseOption } from "@/components/lookup"

export type LookupTransportResponse = BaseOption & {
  number: string
  modelName: string
  driverCode: string
  driverName: string
  divisionCode: string
  divisionName: string
}
