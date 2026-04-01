"use client"

import ErrorToast from "../error-toast"
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar"
import { Button } from "../ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu"
import { Table } from "@tanstack/react-table"
import { Loader2, LogOut, MenuIcon, MoreHorizontalIcon, Settings, User } from "lucide-react"
import Link from "next/link"
import React from "react"

export interface SelectedActionMenuItem {
  icon: React.ReactElement
  text: string
  action: (selectedIds: string[]) => void
}

interface IProps<TData> {
  table: Table<TData>
  items: SelectedActionMenuItem[]
  isLoading: boolean
}

export function DataTableSelectedActionMenu<TData>({ table, items, isLoading }: IProps<TData>) {
  if (isLoading) {
    return (
      <Button variant={"outline"} className="h-8 w-8 p-0" disabled>
        <Loader2 className="h-4 w-4 animate-spin" />
      </Button>
    )
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant={"outline"} className="h-8 w-8 p-0">
          <MoreHorizontalIcon className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-auto">
        {items.map((item, i) => (
          <DropdownMenuItem
            key={i}
            onClick={() =>
              item.action(
                table.getFilteredSelectedRowModel().rows?.map((x) => (x.original as any).id as string)
              )
            }
          >
            {item.icon}
            <span>{item.text}</span>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
