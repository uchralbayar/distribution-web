import { SearchQuery } from "./search-query"
import { SearchViewOptions } from "./search-view-options"
import React from "react"

export type SearchOptionType = {
  key: string
  title: string
}

export type SearchWithOptionsFilter = {
  searchTerm?: string
  searchBy: string
  page: number
  pageSize: number
}

interface IProps {
  placeholder?: string
  options: SearchOptionType[]
  filterData: SearchWithOptionsFilter
  className?: string
  onFilterChange: (params: SearchWithOptionsFilter) => void
}

export const SearchWithOptions = ({
  placeholder,
  options,
  filterData,
  className,
  onFilterChange,
}: IProps) => {
  return (
    <div className="flex items-center gap-2 text-center">
      <SearchQuery
        defaultValue={filterData.searchTerm}
        onDebounced={(value) => {
          onFilterChange({
            searchTerm: value,
            searchBy: filterData.searchBy,
            page: 1,
            pageSize: filterData.pageSize,
          })
        }}
        placeholder={placeholder ?? "Search..."}
        className={className ?? "w-full xl:w-full"}
      />
      <SearchViewOptions
        searchColumns={options ?? []}
        checkedValue={filterData.searchBy}
        onChangeCheckedValue={(value) => {
          onFilterChange({
            searchTerm: filterData.searchTerm,
            searchBy: value,
            page: 1,
            pageSize: filterData.pageSize,
          })
        }}
      />
    </div>
  )
}
