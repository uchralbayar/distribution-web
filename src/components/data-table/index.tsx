import { Skeleton } from "../ui/skeleton"
import { Table, TableBody, TableCell, TableFooter, TableHead, TableHeader, TableRow } from "../ui/table"
import { Table as ReactTable, flexRender } from "@tanstack/react-table"
import { useSearchParams } from "next/navigation"
import React from "react"

interface DataTableProps<TData> {
  table: ReactTable<TData>
  columnCount: number
  isLoading?: boolean
  errorText?: string
}

export function DataTable<TData>({ table, columnCount, isLoading, errorText }: DataTableProps<TData>) {
  const searchParams = useSearchParams()

  const pageSize = Number(searchParams.get("page_size") ?? process.env.NEXT_PUBLIC_DEFAULT_PAGE_SIZE)

  return (
    <Table>
      <TableHeader>
        {table.getHeaderGroups().map((headerGroup) => (
          <TableRow key={headerGroup.id}>
            {headerGroup.headers.map((header) => {
              return (
                <TableHead key={header.id} colSpan={header.colSpan}>
                  {header.isPlaceholder
                    ? null
                    : flexRender(header.column.columnDef.header, header.getContext())}
                </TableHead>
              )
            })}
          </TableRow>
        ))}
      </TableHeader>
      <TableBody>
        {isLoading ?? false ? (
          Array.from({ length: pageSize }).map(() => {
            return table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((column, index) => (
                  <TableCell key={index}>
                    <Skeleton className="h-[32px]" />
                  </TableCell>
                ))}
              </TableRow>
            ))
          })
        ) : errorText ? (
          <TableRow>
            <TableCell colSpan={columnCount} className="h-24 text-center text-red-700">
              {errorText}
            </TableCell>
          </TableRow>
        ) : table.getRowModel().rows?.length ? (
          table.getRowModel().rows.map((row) => {
            const hasIsDeleted = row.getAllCells().some((cell) => cell.column.id === "isDeleted")
            const isDeleted = hasIsDeleted ? row.getValue("isDeleted") === true : false
            return (
              <TableRow
                key={row.id}
                data-state={row.getIsSelected() && "selected"}
                className={isDeleted ? "bg-muted italic text-muted-foreground" : ""}
              >
                {row.getVisibleCells().map((cell) => (
                  <TableCell key={cell.id}>
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </TableCell>
                ))}
              </TableRow>
            )
          })
        ) : (
          <TableRow>
            <TableCell colSpan={columnCount} className="h-24 text-center">
              Хоосон байна.
            </TableCell>
          </TableRow>
        )}
      </TableBody>
      {table
        .getFooterGroups()
        .filter(
          (footerGroup) => footerGroup.headers.filter((header) => header.column.columnDef.footer).length > 0
        ).length > 0 && (
        <TableFooter>
          {table.getFooterGroups().map((footerGroup) => (
            <TableRow key={footerGroup.id}>
              {footerGroup.headers.map((header) => {
                return (
                  <TableHead key={header.id} colSpan={header.colSpan}>
                    {header.isPlaceholder
                      ? null
                      : flexRender(header.column.columnDef.footer, header.getContext())}
                  </TableHead>
                )
              })}
            </TableRow>
          ))}
        </TableFooter>
      )}
    </Table>
  )
}
