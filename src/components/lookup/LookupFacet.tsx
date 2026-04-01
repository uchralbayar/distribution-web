"use client"

import { useIntersectionSentinel } from "./hooks/useIntersectionSentinel"
import { useLoadChildren } from "./hooks/useLoadChildren"
import { useLoadMoreMode } from "./hooks/useLoadMoreMode"
import { useLookupData } from "./hooks/useLookupData"
import { usePrefetchSelectedOptions } from "./hooks/usePrefetchSelectedOptions"
import type { BaseOption, TreeOption } from "./types/base"
import { DEFAULT_DEBOUNCE_MS } from "./types/constants"
import { LookupFacetProps } from "./types/props"
import { LoadMoreFooter } from "./ui/LoadMoreFooter"
import { SuperFacet } from "./ui/SuperFacet"
import { useDebouncedValue } from "@/utils/useDebouncedValue"
import * as React from "react"

function LookupFacetInner<TId extends string | number, T extends BaseOption<TId> | TreeOption<TId>>(
  props: LookupFacetProps<TId, T>,
  ref: React.Ref<HTMLButtonElement>
) {
  const { adapter, disabled, pageSize, extra, extraKey } = props
  const [open, setOpen] = React.useState(false)
  const [searchTerm, setSearchTerm] = React.useState("")
  const [searchBy, setSearchBy] = React.useState("")
  const [searchMatch, setSearchMatch] = React.useState(adapter?.defaultSearchMatch ?? "")

  const debouncedSearch = useDebouncedValue(searchTerm, DEFAULT_DEBOUNCE_MS)

  const selectedIds = React.useMemo<TId[]>(() => props.value ?? [], [props.value])

  const shouldPrefetch = open || selectedIds.length > 0

  const { prefetched } = usePrefetchSelectedOptions({
    open: shouldPrefetch,
    adapter,
    selectedIds,
    extra,
    depKey: extraKey,
  })

  const { items, hasNextPage, fetchNextPage, isFetchingNextPage, isLoading, totalCount } = useLookupData({
    open,
    adapter,
    searchTerm: debouncedSearch,
    searchBy,
    searchMatch,
    pageSize,
    extra,
    extraKey,
    seedItems: prefetched,
    mergeMode: "preferLive",
  })

  const treable = adapter.treable === true
  const { augmentedItems, requestChildren, hasChildren, loading } = useLoadChildren({
    adapter,
    baseItems: items ?? [],
    pageSize,
    searchTerm: debouncedSearch,
    searchBy,
    searchMatch,
    extra,
    depKey: extraKey,
  })

  const finalItems = treable ? augmentedItems : items

  const queryKey = JSON.stringify({ s: debouncedSearch, k: extraKey ?? "", sb: searchBy, sm: searchMatch })
  const loadMoreMode = useLoadMoreMode({ isFetchingNextPage, itemsLength: finalItems.length, queryKey })

  const { setLoadMoreRef } = useIntersectionSentinel(() => {
    if (loadMoreMode === "auto" && hasNextPage && !isFetchingNextPage) fetchNextPage()
  })

  const footer = (
    <LoadMoreFooter
      loading={isFetchingNextPage}
      hasMore={hasNextPage}
      setRef={setLoadMoreRef}
      onLoadMore={() => {
        if (hasNextPage && !isFetchingNextPage) fetchNextPage()
      }}
      mode={loadMoreMode}
      shownCount={finalItems.length}
      totalCount={totalCount ?? undefined}
    />
  )

  return (
    <SuperFacet
      {...props}
      ref={ref}
      title={props.title ?? adapter.title}
      options={finalItems}
      disabled={disabled || isLoading}
      open={open}
      onOpenChange={setOpen}
      searchTerm={searchTerm}
      onSearchChange={setSearchTerm}
      isLoading={isLoading}
      isFetchingNextPage={isFetchingNextPage}
      footer={footer}
      renderOption={(props.renderOption as any) ?? adapter.renderOption}
      contentWidth={props.contentWidth ?? adapter.contentWidth}
      searchByOptions={adapter.searchByOptions}
      searchBy={searchBy}
      onSearchByChange={setSearchBy}
      searchMatch={searchMatch}
      onSearchMatchChange={setSearchMatch}
      treable={treable}
      hasChildren={treable ? (hasChildren as any) : undefined}
      getChildrenCount={treable ? (adapter.getChildrenCount as any) : undefined}
      isLoadingChildren={(id) => loading.has(id)}
      onExpandRequest={treable ? requestChildren : undefined}
      initialSkeletonRowCount={adapter.initialSkeletonRowCount}
      showChildrenCount={adapter.showChildrenCount}
    />
  )
}

export const LookupFacet = React.forwardRef(LookupFacetInner) as <
  TId extends string | number,
  T extends BaseOption<TId> | TreeOption<TId>
>(
  props: LookupFacetProps<TId, T> & { ref?: React.Ref<HTMLButtonElement> }
) => React.ReactElement | null
;(LookupFacet as React.ForwardRefExoticComponent<any>).displayName = "LookupFacet"
