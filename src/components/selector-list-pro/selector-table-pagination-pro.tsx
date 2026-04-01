import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  DoubleArrowLeftIcon,
  DoubleArrowRightIcon,
} from "@radix-ui/react-icons"
import { Table } from "@tanstack/react-table"
import { Loader2 } from "lucide-react"
import { usePathname, useRouter, useSearchParams } from "next/navigation"

interface SelectorTablePaginationProProps<TData> {
  table: Table<TData>
  totalCount: number
  hasNextPage: boolean
  hasPreviousPage: boolean
  storeKey?: string
}

export function SelectorTablePaginationPro<TData>({
  table,
  totalCount,
  hasNextPage,
  hasPreviousPage,
}: SelectorTablePaginationProProps<TData>) {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const page = Number(searchParams.get("page")) || 1
  const pageSize = Number(searchParams.get("page_size")) || 10
  const pageCount = Math.ceil(totalCount / pageSize)

  const setPage = (value: number | string) => {
    const params = new URLSearchParams(searchParams.toString())
    params.set("page", value.toString())
    router.replace(`${pathname}?${params.toString()}`)
  }

  const setPageSize = (value: number | string) => {
    const params = new URLSearchParams(searchParams.toString())
    params.set("page", "1")
    params.set("page_size", value.toString())
    router.replace(`${pathname}?${params.toString()}`)
  }

  return (
    <div className="flex items-center justify-between px-2">
      <div className="flex-1 text-sm text-muted-foreground">
        {`Нийт ${totalCount}.`}
        {table.getIsSomeRowsSelected() &&
          `${table.getFilteredSelectedRowModel().rows.length} мөр сонгосон.`}
      </div>
      <div className="flex items-center space-x-6 lg:space-x-8">
        <div className="flex items-center space-x-2">
          <p className="text-sm font-medium">Хуудсанд харуулах мөрийн тоо</p>
          <Select value={pageSize.toString()} onValueChange={setPageSize}>
            <SelectTrigger className="h-8 w-[70px]">
              <SelectValue placeholder={pageSize} />
            </SelectTrigger>
            <SelectContent side="top">
              {[1, 10, 20, 30, 40, 50].map((size) => (
                <SelectItem key={size} value={`${size}`}>
                  {size}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="flex w-[100px] items-center justify-center text-sm font-medium">
          Хуудас {page} / {pageCount == 0 ? <Loader2 className="ml-1 h-3 w-3 animate-spin" /> : pageCount}
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            className="hidden h-8 w-8 p-0 lg:flex"
            onClick={() => setPage(1)}
            disabled={!hasPreviousPage}
          >
            <span className="sr-only">Go to first page</span>
            <DoubleArrowLeftIcon className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            className="h-8 w-8 p-0"
            onClick={() => setPage(page - 1)}
            disabled={!hasPreviousPage}
          >
            <span className="sr-only">Go to previous page</span>
            <ChevronLeftIcon className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            className="h-8 w-8 p-0"
            onClick={() => setPage(page + 1)}
            disabled={!hasNextPage}
          >
            <span className="sr-only">Go to next page</span>
            <ChevronRightIcon className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            className="hidden h-8 w-8 p-0 lg:flex"
            onClick={() => setPage(pageCount)}
            disabled={!hasNextPage}
          >
            <span className="sr-only">Go to last page</span>
            <DoubleArrowRightIcon className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}
