import type { BaseOption, TreeOption } from "../types/base"
import { SelectionState } from "../utils/tree"
import { CommandItem } from "@/components/ui/command"
import { cn } from "@/lib/utils"
import { CheckIcon, ChevronDownIcon, ChevronRightIcon, Loader2, MinusIcon } from "lucide-react"
import React from "react"

type SuperItemProps<TId extends string | number, TOption extends BaseOption<TId> | TreeOption<TId>> = {
  option: TOption
  selectionState?: SelectionState
  isSelected?: boolean
  multiple?: boolean
  level?: number
  showExpand?: boolean
  hasChildren?: boolean
  childrenCount?: number
  loadingChildren?: boolean
  expanded?: boolean
  showChildrenCount?: boolean
  onSelect: () => void
  onToggleExpand?: () => void
  renderOption?: (option: TOption) => React.ReactNode
}

export function SuperItem<TId extends string | number, TOption extends BaseOption<TId> | TreeOption<TId>>(
  props: SuperItemProps<TId, TOption>
) {
  const {
    option,
    selectionState,
    isSelected,
    multiple,
    level = 0,
    showExpand = false,
    hasChildren,
    childrenCount = 0,
    loadingChildren = false,
    expanded,
    showChildrenCount = false,
    onSelect,
    onToggleExpand,
    renderOption,
  } = props

  const state: SelectionState = selectionState ?? (isSelected ? "checked" : "none")

  return (
    <CommandItem
      key={option.id}
      value={option.id.toString()}
      onSelect={onSelect}
      style={{ paddingLeft: 8 + level * 16 }}
      className="gap-2"
    >
      {/* expand/collapse */}
      {showExpand &&
        (hasChildren ? (
          <button
            type="button"
            aria-label={expanded ? "Collapse" : "Expand"}
            aria-busy={loadingChildren}
            className={cn(
              "grid h-5 w-4 place-items-center rounded hover:bg-muted",
              "text-muted-foreground",
              loadingChildren && "opacity-50"
            )}
            onClick={(e) => {
              e.preventDefault()
              e.stopPropagation()
              if (loadingChildren) return
              onToggleExpand?.()
            }}
          >
            {loadingChildren ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : expanded ? (
              <ChevronDownIcon className="h-4 w-4" />
            ) : (
              <ChevronRightIcon className="h-4 w-4" />
            )}
          </button>
        ) : (
          <span className="inline-block h-5 w-4" />
        ))}

      {multiple && (
        <div
          className={cn(
            "flex h-4 w-4 items-center justify-center rounded-sm border border-primary",
            state === "checked"
              ? "bg-primary text-primary-foreground"
              : state === "indeterminate"
              ? "bg-muted text-muted-foreground"
              : "opacity-50 [&_svg]:invisible"
          )}
        >
          {state === "checked" && <CheckIcon className="h-4 w-4" />}
          {state === "indeterminate" && <MinusIcon className="h-4 w-4" />}
        </div>
      )}

      <div className="min-w-0 flex-1">
        {renderOption ? renderOption(option) : <span className="truncate">{option.label}</span>}
      </div>

      {!multiple && state === "checked" ? (
        <CheckIcon className="ml-auto h-4 w-4 text-muted-foreground" />
      ) : (
        showChildrenCount &&
        childrenCount > 0 && (
          <span
            className="ml-auto shrink-0 text-xs tabular-nums text-muted-foreground opacity-50"
            aria-label={`Хүүхдийн тоо ${childrenCount}`}
            title={`Хүүхдийн тоо: ${childrenCount.toLocaleString()}`}
          >
            ({childrenCount.toLocaleString()})
          </span>
        )
      )}
    </CommandItem>
  )
}
