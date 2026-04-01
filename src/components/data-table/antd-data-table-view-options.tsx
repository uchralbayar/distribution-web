"use client"

import { Button } from "../ui/button"
import { DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent } from "../ui/dropdown-menu"
import { DropdownMenuTrigger } from "@radix-ui/react-dropdown-menu"
import { MixerHorizontalIcon } from "@radix-ui/react-icons"
import { ColumnType } from "antd/es/table"

interface DataTableViewOptionsProps<TData> {
  newColumns: ColumnType<TData>[]
  checkedList: string[]
  onChangeCheckedList: (checkedList: string[]) => void
}

export function AntdDataTableViewOptions<TData>({
  newColumns,
  checkedList,
  onChangeCheckedList,
}: DataTableViewOptionsProps<TData>) {
  const handleColumnToggle = (key: string) => {
    if (checkedList.includes(key)) {
      onChangeCheckedList(checkedList.filter((colKey) => colKey !== key))
    } else {
      onChangeCheckedList([...checkedList, key])
    }
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="sm" className="ml-auto hidden h-8 lg:flex">
          <MixerHorizontalIcon className="mr-2 h-4 w-4" />
          Багана тохируулах
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {newColumns?.map((column) => (
          <DropdownMenuCheckboxItem
            key={column.key}
            checked={column.key ? checkedList.includes(column.key as string) : false}
            onCheckedChange={() => handleColumnToggle(column.key as string)}
          >
            {column.title as string}
          </DropdownMenuCheckboxItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
