"use client"

import type { TreeOption, BaseOption } from "../types/base"
import { FlatList } from "./FlatList"
import { TreeList } from "./TreeList"
import { useInternalState } from "./hooks/useInternalState"
import { useLabelMap } from "./hooks/useLabelMap"
import { usePruneSelection } from "./hooks/usePruneSelection"
import { useSelectionModel } from "./hooks/useSelectionModel"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { cn } from "@/lib/utils"
import { ChevronsUpDownIcon, XIcon } from "lucide-react"
import * as React from "react"

type BaseProps<TId extends string | number> = {
  placeholder?: string
  className?: string
  disabled?: boolean
  open?: boolean
  onOpenChange?: (open: boolean) => void
  searchTerm?: string
  onSearchChange?: (search: string) => void
  isLoading?: boolean
  isFetchingNextPage?: boolean
  footer?: React.ReactNode
  renderOption?: (option: BaseOption<TId> | TreeOption<TId>) => React.ReactNode
  contentWidth?: number | string
  searchByOptions?: { value: string; label: string }[]
  searchBy?: string
  onSearchByChange?: (v: string) => void
  searchMatch?: string | null
  onSearchMatchChange?: (v: string) => void
  initialSkeletonRowCount?: number
  container?: HTMLElement | null
  treable?: boolean
}

type FlatProps<TId extends string | number> = BaseProps<TId> & {
  options: BaseOption<TId>[]
  hasChildren?: undefined
  getChildrenCount?: undefined
  isLoadingChildren?: undefined
  onExpandRequest?: undefined
  showChildrenCount?: undefined
}

type TreeProps<TId extends string | number> = BaseProps<TId> & {
  options: TreeOption<TId>[]
  hasChildren?: (node: TreeOption<TId>) => boolean
  getChildrenCount?: (node: TreeOption<TId>) => number
  isLoadingChildren?: (id: TId) => boolean
  onExpandRequest?: (id: TId) => void
  showChildrenCount?: boolean
}

type SingleProps<TId extends string | number> = (FlatProps<TId> | TreeProps<TId>) & {
  value?: TId | null
  onChange?: (value: TId | null) => void
  multiple?: false
}

type MultiProps<TId extends string | number> = (FlatProps<TId> | TreeProps<TId>) & {
  value?: TId[] | null
  onChange?: (value: TId[] | null) => void
  multiple: true
}

function SuperSelectInner<TId extends string | number>(
  props: SingleProps<TId> | MultiProps<TId>,
  ref: React.Ref<HTMLButtonElement>
) {
  const { options, placeholder = "Сонгох...", className, disabled, container } = props

  const [open, setOpen] = useInternalState(props.open, false, props.onOpenChange)
  usePruneSelection({ ...props, open })
  const { selectedIds, clear, removeOne } = useSelectionModel(props)
  const labelMap = useLabelMap(options)
  const hasValue = selectedIds.length > 0

  const renderTriggerContent = () => {
    if (!hasValue) {
      return <span className="truncate text-left font-normal text-muted-foreground">{placeholder}</span>
    }

    if (props.multiple) {
      const labels = selectedIds.map((id) => ({ id, label: labelMap.get(id) ?? id }))
      const shown = labels.slice(0, 2)
      const rest = labels.length - shown.length

      return (
        <div className="flex min-w-0 flex-1 flex-wrap items-center gap-1 ">
          {shown.map(({ id, label }) => (
            <Badge
              key={`${id}-chip`}
              variant="secondary"
              className="flex max-w-[140px] items-center gap-1 pl-2 pr-1 font-normal"
            >
              <span className="truncate">{label}</span>
              {!disabled && (
                <button
                  type="button"
                  aria-label={`Remove ${id}`}
                  className="grid h-4 w-4 place-items-center rounded hover:bg-muted-foreground/10"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={(e) => {
                    e.preventDefault()
                    e.stopPropagation()
                    removeOne(id)
                  }}
                >
                  <XIcon className="h-3 w-3" />
                </button>
              )}
            </Badge>
          ))}
          {rest > 0 && (
            <Badge variant="secondary" className="font-normal">
              +{rest}
            </Badge>
          )}
        </div>
      )
    }

    const label = labelMap.get(selectedIds[0]!) ?? selectedIds[0]
    return <span className="truncate text-left font-normal">{label}</span>
  }

  const commonStyle = (width?: string | number) =>
    width != null ? { width: typeof width === "number" ? `${width}px` : width } : undefined

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger ref={ref} asChild>
        <Button
          type="button"
          variant="outline"
          role="combobox"
          aria-expanded={open}
          disabled={disabled}
          className={cn("h-9 w-full justify-between", className)}
          asChild
        >
          <div className="flex min-w-0 flex-1">
            {renderTriggerContent()}
            {hasValue ? (
              <button
                type="button"
                aria-label="Clear"
                className="grid h-5 w-5 place-items-center rounded hover:bg-muted"
                onClick={(e) => {
                  e.preventDefault()
                  e.stopPropagation()
                  clear()
                }}
              >
                <XIcon className="h-4 w-4 opacity-60" />
              </button>
            ) : (
              <ChevronsUpDownIcon className="h-4 w-4 opacity-60" />
            )}
          </div>
        </Button>
      </PopoverTrigger>
      <PopoverContent
        className="p-0"
        align="start"
        container={container}
        style={commonStyle(props.contentWidth)}
      >
        {props.treable ? (
          props.multiple ? (
            <TreeList {...props} options={options} multiple />
          ) : (
            <TreeList
              {...props}
              options={options}
              onChange={(v) => {
                props.onChange?.(v)
                if (v != null) setOpen(false)
              }}
            />
          )
        ) : props.multiple ? (
          <FlatList {...props} options={options} multiple />
        ) : (
          <FlatList
            {...props}
            options={options}
            onChange={(v) => {
              props.onChange?.(v)
              if (v != null) setOpen(false)
            }}
          />
        )}
      </PopoverContent>
    </Popover>
  )
}

export const SuperSelect = React.forwardRef(SuperSelectInner) as <TId extends string | number>(
  props: (SingleProps<TId> | MultiProps<TId>) & { ref?: React.Ref<HTMLButtonElement> }
) => React.ReactElement | null
;(SuperSelect as React.ForwardRefExoticComponent<any>).displayName = "SuperSelect"
