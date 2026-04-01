import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useGetPaginationParam, useSetPaginationParam } from "@/hooks/usePaginationParam"
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  DoubleArrowLeftIcon,
  DoubleArrowRightIcon,
} from "@radix-ui/react-icons"
import { Table } from "@tanstack/react-table"
import { useEffect } from "react"

interface DataTablePaginationProps<TData> {
  storeKey: string
  table: Table<TData>
}

export function DataTablePagination<TData>({ storeKey, table }: DataTablePaginationProps<TData>) {
  const { paginationMutateAsync } = useSetPaginationParam(storeKey)
  const { paginationParam, isPaginationLoading } = useGetPaginationParam(storeKey)

  useEffect(() => {
    if (isPaginationLoading) {
      return
    }
    table.setPageSize(paginationParam.pageSize)
    table.setPageIndex(paginationParam.page)
  }, [paginationParam, isPaginationLoading, table])

  if (isPaginationLoading) {
    return <p>Loading...</p>
  }

  const saveValues = async (page: number, pageSize: number) => {
    await paginationMutateAsync({ page, pageSize })
  }

  return (
    <div className="flex items-center justify-between px-2">
      <div className="flex-1 text-sm text-muted-foreground">
        {`Нийт ${table.getFilteredRowModel().rows.length}.`}
        {table.getIsSomeRowsSelected() &&
          `${table.getFilteredSelectedRowModel().rows.length} мөр сонгосон.`}
      </div>
      <div className="flex items-center space-x-6 lg:space-x-8">
        <div className="flex items-center space-x-2">
          <p className="text-sm font-medium">Хуудсанд харуулах мөрийн тоо</p>
          <Select
            value={`${table.getState().pagination.pageSize}`}
            onValueChange={(value) => {
              table.setPageSize(Number(value))
              table.setPageIndex(0)
              saveValues(0, Number(value))
            }}
          >
            <SelectTrigger className="h-8 w-[70px]">
              <SelectValue placeholder={table.getState().pagination.pageSize} />
            </SelectTrigger>
            <SelectContent side="top">
              {[10, 20, 30, 40, 50, 100, 500, 1000].map((pageSize) => (
                <SelectItem key={pageSize} value={`${pageSize}`}>
                  {pageSize}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="flex w-[100px] items-center justify-center text-sm font-medium">
          Хуудас {table.getState().pagination.pageIndex + 1} / {table.getPageCount()}
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            className="hidden h-8 w-8 p-0 lg:flex"
            onClick={() => {
              table.setPageIndex(0)
              saveValues(0, table.getState().pagination.pageSize)
            }}
            disabled={!table.getCanPreviousPage()}
          >
            <span className="sr-only">Go to first page</span>
            <DoubleArrowLeftIcon className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            className="h-8 w-8 p-0"
            onClick={() => {
              table.previousPage()
              saveValues(table.getState().pagination.pageIndex - 1, table.getState().pagination.pageSize)
            }}
            disabled={!table.getCanPreviousPage()}
          >
            <span className="sr-only">Go to previous page</span>
            <ChevronLeftIcon className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            className="h-8 w-8 p-0"
            onClick={() => {
              table.nextPage()
              saveValues(table.getState().pagination.pageIndex + 1, table.getState().pagination.pageSize)
            }}
            disabled={!table.getCanNextPage()}
          >
            <span className="sr-only">Go to next page</span>
            <ChevronRightIcon className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            className="hidden h-8 w-8 p-0 lg:flex"
            onClick={() => {
              table.setPageIndex(table.getPageCount() - 1)
              saveValues(table.getPageCount() - 1, table.getState().pagination.pageSize)
            }}
            disabled={!table.getCanNextPage()}
          >
            <span className="sr-only">Go to last page</span>
            <DoubleArrowRightIcon className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}
