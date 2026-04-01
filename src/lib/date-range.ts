import { endOfWeek, startOfWeek } from "date-fns"
import { DateRange } from "react-day-picker"

export const getThisWeek = (): DateRange => {
  return { from: startOfWeek(Date.now()), to: endOfWeek(Date.now()) }
}

export const toISO = (d?: number | Date) => (d ? new Date(d).toLocaleDateString("en-CA") : undefined)
