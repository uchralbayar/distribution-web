import { SearchByPicker } from "../../SearchByPicker"
import type { TreeOption } from "../types/base"
import {
  findNearestSelectedAncestorId,
  findNode,
  findPath,
  getDescendants,
  getSelectionState,
  normalizeSelection,
} from "../utils/tree"
import { InitialLoading } from "./InitialLoading"
import { SuperItem } from "./SuperItem"
import { useSelectionModel } from "./hooks/useSelectionModel"
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandList } from "@/components/ui/command"
import { cn } from "@/lib/utils"
import * as React from "react"

type BaseProps<TId extends string | number> = {
  options: TreeOption<TId>[]
  placeholder?: string
  className?: string
  searchTerm?: string
  onSearchChange?: (v: string) => void
  isLoading?: boolean
  isFetchingNextPage?: boolean
  footer?: React.ReactNode
  renderOption?: (option: TreeOption<TId>) => React.ReactNode
  searchByOptions?: { value: string; label: string }[]
  searchBy?: string
  onSearchByChange?: (v: string) => void
  searchMatch?: string | null
  onSearchMatchChange?: (v: string) => void
  initialSkeletonRowCount?: number
  hasChildren?: (node: TreeOption<TId>) => boolean
  getChildrenCount?: (node: TreeOption<TId>) => number
  isLoadingChildren?: (id: TId) => boolean
  onExpandRequest?: (nodeId: TId) => void
  showChildrenCount?: boolean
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

export function TreeList<TId extends string | number>(props: SingleProps<TId> | MultiProps<TId>) {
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
    hasChildren: hasChildrenProp,
    getChildrenCount,
    onExpandRequest,
    showChildrenCount,
  } = props
  const { selectedSet, setSelected } = useSelectionModel(props)

  const [expanded, setExpanded] = React.useState<Set<TId>>(new Set())
  const toggleExpand = React.useCallback((id: TId) => {
    setExpanded((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }, [])

  const handleSelect = React.useCallback(
    (node: TreeOption<TId>, ancestorSelected: boolean) => {
      if (!multiple) {
        setSelected([node.id])
        return
      }

      let next = new Set<TId>(Array.from(selectedSet))

      if (ancestorSelected) {
        const ancId = findNearestSelectedAncestorId(options, node.id, selectedSet)
        if (ancId) {
          next.delete(ancId)
          const ancNode = findNode(options, ancId)
          if (ancNode) {
            const path = findPath([ancNode], node.id) ?? []
            const pathIds = new Set<TId>(path.map((p) => p.id))
            const banned = new Set<TId>([node.id, ...getDescendants(node), ...Array.from(pathIds)])
            const ancDesc = getDescendants(ancNode)
            for (const id of ancDesc) if (!banned.has(id)) next.add(id)
          }
        }
      } else {
        if (next.has(node.id)) {
          next.delete(node.id)
          for (const id of getDescendants(node)) next.delete(id)
        } else {
          next.add(node.id)
          for (const id of getDescendants(node)) next.delete(id)
        }
      }

      next = normalizeSelection(options, next)
      setSelected(Array.from(next))
    },
    [multiple, selectedSet, setSelected, options]
  )

  const renderNodes = React.useCallback(
    (nodes: TreeOption<TId>[], level = 0, ancestorSelected = false): React.ReactNode => {
      return nodes.flatMap((node) => {
        // const hasChildren = !!node.children?.length
        const hasChildren = hasChildrenProp ? hasChildrenProp(node) : !!node.children?.length
        const childrenCount = node.children?.length ?? getChildrenCount?.(node)
        const isExpanded = hasChildren && expanded.has(node.id)
        const loadingChildren = isExpanded && (props.isLoadingChildren?.(node.id) ?? false)

        const selectionState = multiple
          ? getSelectionState(node, selectedSet, ancestorSelected)
          : selectedSet.has(node.id)
          ? "checked"
          : "none"

        const selfSelected = ancestorSelected || selectedSet.has(node.id)

        const row = (
          <SuperItem
            key={node.id}
            option={node}
            selectionState={selectionState}
            multiple={multiple}
            level={level}
            showExpand={true}
            hasChildren={hasChildren}
            childrenCount={childrenCount}
            loadingChildren={loadingChildren}
            expanded={isExpanded}
            onSelect={() => handleSelect(node, ancestorSelected)}
            // onToggleExpand={hasChildren ? () => toggleExpand(node.id) : undefined}
            onToggleExpand={
              hasChildren
                ? () => {
                    if (loadingChildren) return
                    if (!expanded.has(node.id)) onExpandRequest?.(node.id)
                    toggleExpand(node.id)
                  }
                : undefined
            }
            renderOption={renderOption}
            showChildrenCount={showChildrenCount}
          />
        )

        const kids =
          isExpanded && node.children?.length ? renderNodes(node.children, level + 1, selfSelected) : null
        return kids ? [row, kids] : [row]
      })
    },
    [multiple, selectedSet, expanded, toggleExpand, handleSelect]
  )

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
          <div className="flex h-[37px] items-center border-b p-0.5">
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
              {renderNodes(options)}
              {footer}
            </CommandGroup>
          </>
        )}
      </CommandList>
    </Command>
  )
}
