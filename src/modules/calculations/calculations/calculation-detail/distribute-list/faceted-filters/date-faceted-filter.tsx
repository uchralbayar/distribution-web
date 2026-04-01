import { DateFilterSchema } from "./schema"
import { DatePickerWithRange } from "@/components/date-picker-with-range"
import { Table } from "@tanstack/react-table"
import { format } from "date-fns"
import { useSearchParams } from "next/navigation"
import React, { useEffect } from "react"

interface IProps<TData> {
  table: Table<TData>
}

export function DateFacetedFilter<TData>({ table }: IProps<TData>) {
  const searchParams = useSearchParams()

  const handleChange = (from: any, to?: any) => {
    const column = table.getColumn("Огноо")
    if (column) {
      column.setFilterValue({
        from: from ? format(new Date(from ?? ""), "yyyy-MM-dd") : undefined,
        to: to ? format(new Date(to ?? ""), "yyyy-MM-dd") : undefined,
      })
    }
  }

  const parsedFilter = DateFilterSchema.safeParse({
    beginDate: searchParams.get("begin_date") || undefined,
    endDate: searchParams.get("end_date") || undefined,
  })

  if (!parsedFilter.success) {
    throw new Error(parsedFilter.error.message)
  }

  const beginDate = format(new Date(parsedFilter.data.beginDate ?? ""), "yyyy-MM-dd")
  const endDate = format(new Date(parsedFilter.data.endDate ?? ""), "yyyy-MM-dd")

  useEffect(() => {
    const column = table.getColumn("Огноо")

    if (column && beginDate && endDate) {
      column.setFilterValue({
        from: beginDate ? beginDate : undefined,
        to: endDate ? endDate : undefined,
      })
    }
  }, [table])

  return (
    <DatePickerWithRange
      onChange={(value) => handleChange(value?.from, value?.to)}
      defaultValue={{ from: parsedFilter.data.beginDate, to: parsedFilter.data.endDate }}
    />
  )
}
