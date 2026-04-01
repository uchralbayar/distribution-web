import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Skeleton } from "@/components/ui/skeleton"
import { cn } from "@/lib/utils"
import { Loader2, Check } from "lucide-react"
import * as React from "react"

export type LookupListProps<TOption> = {
  search: string
  onSearchChange: (v: string) => void
  emptyText?: string
  items: TOption[]
  isLoading: boolean
  isFetchingNextPage: boolean
  loadMoreRef: React.Ref<HTMLDivElement>
  renderRow: (opt: TOption, isSelected: boolean) => React.ReactNode
  renderSkeletonRow?: (index: number) => React.ReactNode
  getValue: (opt: TOption) => string
  onPick: (opt: TOption) => void
  isSelected: (opt: TOption) => boolean
  isInitialLoading?: boolean
  skeletonCount?: number
  hasNextPage: boolean
}

export function LookupList<TOption>(props: LookupListProps<TOption>) {
  const {
    search,
    onSearchChange,
    emptyText = "Илэрц олдсонгүй",
    items,
    isLoading,
    isFetchingNextPage,
    loadMoreRef,
    renderRow,
    renderSkeletonRow,
    getValue,
    onPick,
    isSelected,
    isInitialLoading = false,
    skeletonCount = 6,
    hasNextPage = false,
  } = props

  return (
    <Command shouldFilter={false}>
      <CommandInput value={search} onValueChange={onSearchChange} placeholder="Хайх..." />
      <CommandList className="max-h-[320px]">
        {!isLoading && (
          <CommandEmpty className="py-10 text-center text-sm text-muted-foreground">
            {emptyText}
          </CommandEmpty>
        )}
        <ScrollArea className="h-[320px]">
          <CommandGroup>
            {isInitialLoading && items.length === 0
              ? Array.from({ length: skeletonCount }).map((_, i) => (
                  <div key={`sk-${i}`} className="px-2 py-1.5">
                    {renderSkeletonRow ? renderSkeletonRow(i) : <Skeleton className="h-4 w-full" />}
                  </div>
                ))
              : items.map((opt, idx) => (
                  <CommandItem
                    key={idx}
                    value={getValue(opt)}
                    onSelect={() => onPick(opt)}
                    className="flex items-center justify-between gap-3"
                  >
                    <div className="w-full min-w-0">{renderRow(opt, isSelected(opt))}</div>
                    <Check className={cn("h-4 w-4", isSelected(opt) ? "opacity-100" : "opacity-0")} />
                  </CommandItem>
                ))}
          </CommandGroup>
          {hasNextPage ? (
            <div ref={loadMoreRef} className="flex h-8 items-center justify-center">
              {isFetchingNextPage ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
            </div>
          ) : (
            !isLoading && (
              <div className="px-3 py-2 text-center text-xs text-muted-foreground">
                Бүх үр дүнг үзүүллээ
              </div>
            )
          )}
        </ScrollArea>
      </CommandList>
    </Command>
  )
}
