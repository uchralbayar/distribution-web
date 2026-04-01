"use client"

import { useInfiniteLookup, useLookupSelected } from "../hooks/useInfiniteLookup"
import { BaseOption, LookupAdapter } from "../types/base"
import { LookupList } from "./ui/LookupList"
import { LookupPopover } from "./ui/LookupPopover"
import { LookupTrigger } from "./ui/LookupTrigger"
import { cn } from "@/lib/utils"
import { useDebouncedValue } from "@/utils/useDebouncedValue"
import React from "react"

export type LookupSelectProps<TOption extends BaseOption> = {
  value?: string | null
  onChange: (option: TOption | null) => void
  adapter: LookupAdapter<TOption>
  placeholder?: string
  emptyText?: string
  pageSize?: number
  renderOption?: (opt: TOption) => React.ReactNode
  renderSkeletonRow?: (index: number) => React.ReactNode
  getOptionLabel?: (opt: TOption) => string
  getOptionSubtitle?: (opt: TOption) => string | undefined
  disabled?: boolean
  allowClear?: boolean
  extra?: Record<string, unknown>
  className?: string
  contentClassName?: string
}

const DEFAULT_PAGE_SIZE = 10

function LookupSelectInner<TOption extends BaseOption>(
  props: LookupSelectProps<TOption>,
  ref: React.Ref<HTMLButtonElement>
) {
  const {
    value,
    onChange,
    adapter,
    placeholder = "Сонгох",
    emptyText = "Илэрц олдсонгүй",
    pageSize = DEFAULT_PAGE_SIZE,
    renderOption,
    renderSkeletonRow,
    getOptionLabel = (o) => o.name,
    getOptionSubtitle,
    disabled,
    allowClear = true,
    extra,
    className,
    contentClassName,
  } = props

  const [open, setOpen] = React.useState(false)
  const [search, setSearch] = React.useState("")
  const debouncedSearch = useDebouncedValue(search, 350)
  const [sentinel, setSentinel] = React.useState<HTMLDivElement | null>(null)
  const setLoadMoreRef = React.useCallback((node: HTMLDivElement | null) => {
    setSentinel(node)
  }, [])

  const { items, isLoading, isFetching, isFetchingNextPage, hasNextPage, fetchNextPage, status } =
    useInfiniteLookup<TOption>({
      open,
      adapter,
      searchTerm: debouncedSearch,
      pageSize,
      extra,
    })

  // selected label resolver
  const { data: selectedOption } = useLookupSelected<TOption>({ value, adapter })
  const selectedLabel = React.useMemo(() => {
    if (selectedOption) return getOptionLabel(selectedOption as TOption)
    const found = items.find((i) => i.id === value)
    return found ? getOptionLabel(found as TOption) : placeholder
  }, [selectedOption, items, value, getOptionLabel, placeholder])

  // infinite scroll sentinel
  React.useEffect(() => {
    if (!open || !sentinel) return
    const io = new IntersectionObserver((entries) => {
      const e = entries[0]
      if (e.isIntersecting && hasNextPage && !isFetchingNextPage) {
        fetchNextPage()
      }
    })
    io.observe(sentinel)
    return () => io.disconnect()
  }, [open, sentinel, hasNextPage, isFetchingNextPage, fetchNextPage])

  const handlePick = (opt: TOption) => {
    onChange(opt)
    setOpen(false)
  }

  const isInitialLoading = open && (!items || (items.length ?? 0) === 0) && (isLoading || isFetching)

  return (
    <LookupPopover
      open={open}
      onOpenChange={(v) => {
        setOpen(v)
        if (v) setSearch("")
      }}
      trigger={
        <LookupTrigger
          ref={ref}
          open={open}
          disabled={disabled}
          className={className}
          label={selectedLabel}
          allowClear={allowClear}
          hasValue={Boolean(value)}
          onClear={() => onChange(null)}
          onTrigger={() => {
            setOpen((prev) => !prev)
            if (!open) setSearch("")
          }}
        />
      }
      content={
        <LookupList
          search={search}
          onSearchChange={setSearch}
          emptyText={emptyText}
          items={items}
          isLoading={isLoading || (open && status === "pending")}
          isFetchingNextPage={Boolean(isFetchingNextPage)}
          loadMoreRef={setLoadMoreRef}
          renderRow={(opt, _sel) => (
            <div>
              <div className={cn("truncate", _sel && "font-semibold")}>
                {renderOption ? renderOption(opt) : getOptionLabel(opt)}
              </div>
              {getOptionSubtitle?.(opt) ? (
                <div className="truncate text-xs text-muted-foreground">{getOptionSubtitle?.(opt)}</div>
              ) : null}
            </div>
          )}
          renderSkeletonRow={renderSkeletonRow}
          getValue={(opt) => getOptionLabel(opt)}
          onPick={handlePick}
          isSelected={(opt) => opt.id === value}
          isInitialLoading={isInitialLoading}
          skeletonCount={DEFAULT_PAGE_SIZE}
          hasNextPage={hasNextPage}
        />
      }
      contentClassName={contentClassName}
    />
  )
}

export const LookupSelect = React.forwardRef(LookupSelectInner) as <TOption extends BaseOption>(
  props: LookupSelectProps<TOption> & { ref?: React.Ref<HTMLElement> }
) => React.ReactElement | null
;(LookupSelect as React.ForwardRefExoticComponent<any>).displayName = "LookupSelect"
