"use client"

import { Button } from "@/components/ui/button"
import { ChevronsDownIcon, Loader2 } from "lucide-react"
import * as React from "react"

export type LoadMoreMode = "auto" | "button"

export type LoadMoreProps = {
  loading?: boolean
  hasMore?: boolean
  setRef?: (el: HTMLDivElement | null) => void
  onLoadMore?: () => void
  mode?: LoadMoreMode
  shownCount?: number
  totalCount?: number | null
}

const nf = new Intl.NumberFormat()

export function LoadMoreFooter(props: LoadMoreProps) {
  const {
    loading = false,
    hasMore = false,
    setRef,
    onLoadMore,
    mode = "auto",
    shownCount = 0,
    totalCount,
  } = props

  if (!hasMore) {
    return <div className="text-center text-xs text-muted-foreground opacity-50">Бүх үр дүнг үзүүллээ</div>
  }

  if (mode === "button") {
    const cappedShown = totalCount != null ? Math.min(shownCount, totalCount) : shownCount
    const counter = totalCount != null ? `${nf.format(cappedShown)} / ${nf.format(totalCount)}` : ""
    return (
      <Button
        type="button"
        variant="ghost"
        size="sm"
        onClick={() => {
          if (!loading) onLoadMore?.()
        }}
        aria-label={counter ? `Цааш үзэх — ${counter}` : "Цааш үзэх"}
        aria-busy={loading}
        className="mt-1 flex w-full items-center justify-between gap-2"
        disabled={loading}
      >
        <div className="flex items-center gap-2">
          {loading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <ChevronsDownIcon className="h-4 w-4" />
          )}
          <span>Цааш үзэх</span>
        </div>
        <span
          className="truncate text-xs font-normal tabular-nums text-muted-foreground"
          aria-live="polite"
        >
          {counter}
        </span>
      </Button>
    )
  }

  if (loading) {
    return (
      <div
        className="py-2 text-center text-xs text-muted-foreground"
        role="status"
        aria-live="polite"
        aria-atomic
        aria-busy
      >
        <Loader2 className="mr-2 inline h-3.5 w-3.5 animate-spin" />
        <span className="truncate">Дараагийн хуудсыг татаж байна…</span>
      </div>
    )
  }

  return <div ref={setRef} className="h-6" aria-hidden />
}
