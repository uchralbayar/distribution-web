"use client"

import type { BaseOption, TreeOption } from "../types/base"
import { FlatList } from "./FlatList"
import { TreeList } from "./TreeList"
import { useInternalState } from "./hooks/useInternalState"
import { usePruneSelection } from "./hooks/usePruneSelection"
import { useSelectionModel } from "./hooks/useSelectionModel"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Command, CommandGroup, CommandItem, CommandSeparator } from "@/components/ui/command"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Separator } from "@/components/ui/separator"
import { PlusCircledIcon } from "@radix-ui/react-icons"
import * as React from "react"

type BaseProps<TId extends string | number> = {
  title?: string
  value?: TId[] | null
  onChange?: (v: TId[] | null) => void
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
  hasChildren?: (node: TreeOption<TId>) => boolean
  getChildrenCount?: (node: TreeOption<TId>) => number
  isLoadingChildren?: (id: TId) => boolean
  onExpandRequest?: (id: TId) => void
  showChildrenCount?: boolean
  showChips?: boolean
  showSelectedText?: boolean
}

type FlatProps<TId extends string | number> = BaseProps<TId> & {
  options: BaseOption<TId>[]
  treable?: false
}

type TreeProps<TId extends string | number> = BaseProps<TId> & {
  options: TreeOption<TId>[]
  treable: true
}

function SuperFacetInner<TId extends string | number>(
  props: FlatProps<TId> | TreeProps<TId>,
  ref: React.Ref<HTMLButtonElement>
) {
  const { title = "Шүүлтүүр", options, showChips = true, showSelectedText = true } = props

  const [open, setOpen] = useInternalState(props.open, false, props.onOpenChange)
  usePruneSelection<TId>({ ...props, multiple: true, open })
  const { selectedSet, clear } = useSelectionModel<TId>({ ...props, multiple: true })

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger ref={ref} asChild>
        <Button variant="outline" size="sm" className="h-8 border-dashed">
          <PlusCircledIcon className="mr-2 h-4 w-4" />
          {title}
          {selectedSet?.size > 0 && (
            <>
              <Separator orientation="vertical" className="mx-2 h-4" />
              <Badge variant="secondary" className="rounded-sm px-1 font-normal lg:hidden">
                {selectedSet.size}
              </Badge>
              <div className="hidden space-x-1 lg:flex">
                {!showChips || selectedSet.size > 2 ? (
                  <Badge variant="secondary" className="rounded-sm px-1 font-normal">
                    {selectedSet.size} {showSelectedText && "сонгогдсон"}
                  </Badge>
                ) : (
                  options
                    .filter((opt) => selectedSet.has(opt.id))
                    .map((opt) => (
                      <Badge variant="secondary" key={opt.id} className="rounded-sm px-1 font-normal">
                        {opt.label}
                      </Badge>
                    ))
                )}
              </div>
            </>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent
        className="p-0"
        align="start"
        style={
          props.contentWidth != null
            ? {
                width:
                  typeof props.contentWidth === "number" ? `${props.contentWidth}px` : props.contentWidth,
              }
            : undefined
        }
      >
        {props.treable ? (
          <TreeList {...props} options={options} multiple />
        ) : (
          <FlatList {...props} options={options} multiple />
        )}
        {selectedSet.size > 0 && (
          <Command>
            <CommandSeparator />
            <CommandGroup>
              <CommandItem onSelect={() => clear()} className="justify-center text-center">
                Шүүлт цэвэрлэх
              </CommandItem>
            </CommandGroup>
          </Command>
        )}
      </PopoverContent>
    </Popover>
  )
}

export const SuperFacet = React.forwardRef(SuperFacetInner) as <TId extends string | number>(
  props: (FlatProps<TId> | TreeProps<TId>) & { ref?: React.Ref<HTMLButtonElement> }
) => React.ReactElement | null
;(SuperFacet as React.ForwardRefExoticComponent<any>).displayName = "SuperFacet"
