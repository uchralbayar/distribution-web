import { SearchByPicker } from "../../SearchByPicker"
import type { BaseOption } from "../types/base"
import { InitialLoading } from "./InitialLoading"
import { SuperItem } from "./SuperItem"
import { useSelectionModel } from "./hooks/useSelectionModel"
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandList } from "@/components/ui/command"
import { cn } from "@/lib/utils"
import * as React from "react"

type BaseProps<TId extends string | number> = {
  options: BaseOption<TId>[]
  placeholder?: string
  className?: string
  searchTerm?: string
  onSearchChange?: (v: string) => void
  isLoading?: boolean
  isFetchingNextPage?: boolean
  footer?: React.ReactNode
  renderOption?: (option: BaseOption<TId>) => React.ReactNode
  searchByOptions?: { value: string; label: string }[]
  searchBy?: string
  onSearchByChange?: (v: string) => void
  searchMatch?: string | null
  onSearchMatchChange?: (v: string) => void
  initialSkeletonRowCount?: number
}

type SingleProps<TId extends string | number> = BaseProps<TId> & {
  value?: TId | null
  onChange?: (value: TId | null) => void
  multiple?: false
}

type MultiProps<TId extends string | number> = BaseProps<TId> & {
  value?: TId[] | null
  onChange?: (value: TId[] | null) => void
  multiple: true
}

export function FlatList<TId extends string | number>(props: SingleProps<TId> | MultiProps<TId>) {
  const {
    options,
    placeholder = "Хайх...",
    className,
    multiple,
    searchTerm,
    onSearchChange,
    isLoading,
    isFetchingNextPage,
    footer,
    renderOption,
    searchByOptions,
    searchBy,
    onSearchByChange,
    searchMatch,
    onSearchMatchChange,
    initialSkeletonRowCount = 10,
  } = props
  const { selectedSet, toggle } = useSelectionModel(props)

  return (
    <Command shouldFilter={!onSearchChange} className={cn("w-full", className)}>
      <div className="flex items-center">
        <div className="min-w-0 flex-1">
          <CommandInput
            placeholder={placeholder}
            className="h-9 w-full"
            value={searchTerm}
            onValueChange={onSearchChange}
          />
        </div>

        {searchByOptions?.length ? (
          <div className="flex h-[37px] items-center border-b py-0.5 pr-1">
            <SearchByPicker
              options={searchByOptions}
              value={searchBy}
              onChange={onSearchByChange}
              match={searchMatch}
              onMatchChange={onSearchMatchChange}
            />
          </div>
        ) : null}
      </div>
      <CommandList aria-busy={!!(isLoading || isFetchingNextPage)}>
        {isLoading ? (
          <InitialLoading rowCount={initialSkeletonRowCount} />
        ) : (
          <>
            <CommandEmpty>Илэрц олдсонгүй</CommandEmpty>
            <CommandGroup>
              {options.map((opt) => (
                <SuperItem
                  key={opt.id}
                  option={opt}
                  isSelected={selectedSet.has(opt.id)}
                  multiple={multiple}
                  onSelect={() => toggle(opt.id)}
                  renderOption={renderOption}
                />
              ))}
              {footer}
            </CommandGroup>
          </>
        )}
      </CommandList>
    </Command>
  )
}
