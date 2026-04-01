import { Skeleton } from "@/components/ui/skeleton"
import { TableCell, TableRow } from "@/components/ui/table"
import React from "react"

const TransporOrderListTableLoading = () => {
  const loadingRows = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

  return (
    <>
      {loadingRows.map((row) => (
        <TableRow key={row}>
          <TableCell>
            <Skeleton className="h-[24px]" />
          </TableCell>
          <TableCell>
            <Skeleton className="h-[24px]" />
          </TableCell>
          <TableCell className="hidden md:table-cell">
            <Skeleton className="h-[24px]" />
          </TableCell>
          <TableCell className="hidden xl:table-cell">
            <Skeleton className="h-[24px]" />
          </TableCell>
          <TableCell className="hidden lg:table-cell">
            <Skeleton className="h-[24px]" />
          </TableCell>
          <TableCell className="hidden xl:table-cell">
            <Skeleton className="h-[24px]" />
          </TableCell>
          <TableCell className="hidden xl:table-cell">
            <Skeleton className="h-[24px]" />
          </TableCell>
          <TableCell className="hidden xl:table-cell">
            <Skeleton className="h-[24px]" />
          </TableCell>
          <TableCell className="hidden lg:table-cell">
            <Skeleton className="h-[24px]" />
          </TableCell>
          <TableCell>
            <Skeleton className="h-[24px]" />
          </TableCell>
        </TableRow>
      ))}
    </>
  )
}

export default TransporOrderListTableLoading
