import { Skeleton } from "@/components/ui/skeleton"
import { TableCell, TableRow } from "@/components/ui/table"
import React from "react"

export const CustomerSelectorContentLoading = () => {
  return (
    <>
      {Array.from({ length: 10 }).map((value, index) => {
        return (
          <TableRow key={index}>
            <TableCell className="py-2">
              <Skeleton className="h-[20px]" />
            </TableCell>
            <TableCell className="py-2">
              <Skeleton className="h-[20px]" />
            </TableCell>
            <TableCell className="py-2">
              <Skeleton className="h-[20px]" />
            </TableCell>
          </TableRow>
        )
      })}
    </>
  )
}
