import { getThisWeek } from "@/lib/date-range"
import { Row } from "@tanstack/react-table"
import { isAfter, isBefore, isEqual } from "date-fns"
import { z } from "zod"

const thisWeek = getThisWeek()

export const DateFilterSchema = z.object({
  beginDate: z
    .string()
    .optional()
    .transform((str) => (str ? new Date(str) : thisWeek.from)),
  endDate: z
    .string()
    .optional()
    .transform((str) => (str ? new Date(str) : thisWeek.to)),
})

export type DateFilterParams = z.infer<typeof DateFilterSchema>

export const DateFilter = <TData extends Record<string, any>>(
  row: Row<TData>,
  columnId: string,
  filterValue: { from: string | null; to: string | null }
): boolean => {
  const fromDate = filterValue.from ? new Date(filterValue.from) : null
  const toDate = filterValue.to ? new Date(filterValue.to) : null

  const cellValue = row.getValue(columnId)

  if (!cellValue || (typeof cellValue !== "string" && typeof cellValue !== "number")) return false

  const cellDate = new Date(cellValue)

  if (isNaN(cellDate.getTime())) return false

  if (fromDate && toDate) {
    return (
      (isEqual(cellDate, fromDate) || isAfter(cellDate, fromDate)) &&
      (isEqual(cellDate, toDate) || isBefore(cellDate, toDate))
    )
  }
  if (fromDate) {
    return isEqual(cellDate, fromDate) || isAfter(cellDate, fromDate)
  }
  if (toDate) {
    return isEqual(cellDate, toDate) || isBefore(cellDate, toDate)
  }
  return true
}
