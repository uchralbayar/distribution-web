import { BaseOption, LookupAdapter, LookupPage } from "../types/base"
import { useInfiniteQuery, useQuery } from "@tanstack/react-query"

export function useInfiniteLookup<TOption extends BaseOption>(params: {
  open: boolean
  adapter: LookupAdapter<TOption>
  searchTerm: string
  pageSize: number
  extra?: Record<string, unknown>
}) {
  const { open, adapter, searchTerm, pageSize, extra } = params

  const query = useInfiniteQuery<LookupPage<TOption>>({
    queryKey: ["lookup", adapter, searchTerm, pageSize, extra],
    queryFn: async ({ pageParam = null }) =>
      adapter.getPage({ page: pageParam as number, pageSize, searchTerm, extra }),
    initialPageParam: null,
    getNextPageParam: (lastPage) => lastPage.nextCursor ?? undefined,
    enabled: open,
  })

  const flatItems = query.data?.pages.flatMap((p) => p.items) ?? []

  return { ...query, items: flatItems }
}

export function useLookupSelected<TOption extends BaseOption>(params: {
  value?: string | null
  adapter: LookupAdapter<TOption>
}) {
  const { value, adapter } = params
  const q = useQuery<TOption | null>({
    queryKey: ["lookup-selected", adapter, value],
    queryFn: async () => (value && adapter.getById ? adapter.getById(value) : null),
    enabled: Boolean(value && adapter.getById),
  })
  return q
}
