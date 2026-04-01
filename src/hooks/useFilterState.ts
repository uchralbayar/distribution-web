"use client"

import { ReadonlyURLSearchParams, usePathname, useRouter, useSearchParams } from "next/navigation"
import { useMemo, useCallback } from "react"

export function useFilterState<TParams>(
  fromUrl: (sp: ReadonlyURLSearchParams) => TParams,
  toUrl: (params: TParams) => string,
  opts?: { resetKeys?: (keyof TParams)[] }
) {
  const router = useRouter()
  const pathname = usePathname()
  const sp = useSearchParams()

  const params = useMemo(() => fromUrl(sp), [sp])

  const setQuery = useCallback(
    (patch: Partial<TParams>) => {
      const merged: TParams = { ...params, ...patch }
      const resetPage = opts?.resetKeys?.some((k) => k in patch)
      const next = resetPage === true ? { ...merged, page: 1 } : merged

      const url = `${pathname}?${toUrl(next)}`
      const cur = `${pathname}?${toUrl(params)}`
      if (url !== cur) router.replace(url, { scroll: false })
    },
    [params, pathname, router]
  )

  return { params, setQuery }
}
