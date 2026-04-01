import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useSetPaginationParam } from "@/hooks/usePaginationParam"
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from "lucide-react"
import React from "react"

export type PaginationProps = {
  id: string
  page: number
  pageSize: number
  pageCount?: number
  totalCount: number
  hasPreviousPage: boolean
  hasNextPage: boolean
  onChanged: () => void
}

const Pagination: React.FC<PaginationProps> = ({
  id,
  page,
  pageSize,
  pageCount,
  totalCount,
  hasPreviousPage,
  hasNextPage,
  onChanged,
}) => {
  const { isPaginationSetting, paginationMutateAsync } = useSetPaginationParam(id)

  const handlePageChanged = async (value: number) => {
    const paginationParam = { page: value, pageSize: pageSize }
    await paginationMutateAsync(paginationParam)
    onChanged()
  }

  const handlePageSizeChanged = async (value: number) => {
    await paginationMutateAsync({ page: 1, pageSize: value })
    onChanged()
  }

  return (
    <div className="flex items-center space-x-6 lg:space-x-8">
      <div className="text-sm font-medium">Нийт тоо: {totalCount}</div>
      <div className="flex items-center space-x-2">
        <p className="text-sm font-medium">Хуудсанд харуулах тоо:</p>
        <Select
          value={`${pageSize}`}
          onValueChange={(value) => handlePageSizeChanged(Number(value))}
          disabled={isPaginationSetting}
        >
          <SelectTrigger className="h-8 w-[70px]">
            <SelectValue placeholder={10} />
          </SelectTrigger>
          <SelectContent side="top">
            {[5, 8, 10, 20, 30, 40, 50].map((pageSize) => (
              <SelectItem key={pageSize} value={`${pageSize}`}>
                {pageSize}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="flex w-[100px] items-center justify-center text-sm font-medium">
        Хуудас: {page} / {Math.ceil(totalCount / pageSize)}
      </div>
      <div className="flex items-center space-x-2">
        <Button
          variant="outline"
          className="hidden h-8 w-8 p-0 lg:flex"
          onClick={() => handlePageChanged(1)}
          disabled={!hasPreviousPage || isPaginationSetting}
        >
          <span className="sr-only">Go to first page</span>
          <ChevronsLeft className="h-4 w-4" />
        </Button>
        <Button
          variant="outline"
          className="h-8 w-8 p-0"
          onClick={() => handlePageChanged(page - 1)}
          disabled={!hasPreviousPage || isPaginationSetting}
        >
          <span className="sr-only">Go to previous page</span>
          <ChevronLeft className="h-4 w-4" />
        </Button>
        <Button
          variant="outline"
          className="h-8 w-8 p-0"
          onClick={() => handlePageChanged(page + 1)}
          disabled={!hasNextPage || isPaginationSetting}
        >
          <span className="sr-only">Go to next page</span>
          <ChevronRight className="h-4 w-4" />
        </Button>
        <Button
          variant="outline"
          className="hidden h-8 w-8 p-0 lg:flex"
          onClick={() => handlePageChanged(Math.ceil(totalCount / pageSize))}
          disabled={!hasNextPage || isPaginationSetting}
        >
          <span className="sr-only">Go to last page</span>
          <ChevronsRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}

export default Pagination
