"use client"

import { Button } from "./ui/button"
import { DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent } from "./ui/dropdown-menu"
import { DropdownMenuTrigger } from "@radix-ui/react-dropdown-menu"
import { MixerHorizontalIcon } from "@radix-ui/react-icons"
import { ColumnType } from "antd/es/table"

interface SearchViewOptionsProps<TData> {
  searchColumns: ColumnType<TData>[]
  checkedValue: string
  onChangeCheckedValue: (checkedValue: string) => void
}

export function SearchViewOptions<TData>({
  searchColumns,
  checkedValue,
  onChangeCheckedValue,
}: SearchViewOptionsProps<TData>) {
  const handleColumnToggle = (key: string) => {
    onChangeCheckedValue(key)
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="sm" className="ml-auto h-8">
          <MixerHorizontalIcon className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start">
        {searchColumns?.map((column) => (
          <DropdownMenuCheckboxItem
            key={column.key}
            checked={checkedValue === column.key}
            onCheckedChange={() => handleColumnToggle(column.key as string)}
          >
            {column.title as string}
          </DropdownMenuCheckboxItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
