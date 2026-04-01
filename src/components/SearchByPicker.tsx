"use client"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { MixerHorizontalIcon } from "@radix-ui/react-icons"
import * as React from "react"

export type SearchByOption = { value: string; label: string }

type Props = {
  options: SearchByOption[]
  value?: string | null
  onChange?: (v: string) => void
  match?: string | null
  onMatchChange?: (v: string) => void
  className?: string
}

export function SearchByPicker({ options, value, onChange, match, onMatchChange, className }: Props) {
  React.useEffect(() => {
    if (!options.length) return
    const exists = value && options.some((o) => o.value === value)
    if (!exists) {
      onChange?.(options[0].value)
    }
  }, [options, value, onChange])

  const current = value ?? options[0]?.value

  const handleToggle = (optValue: string, nextChecked: boolean | "indeterminate") => {
    const checked = nextChecked === "indeterminate" ? true : nextChecked
    if (!checked) return
    if (optValue !== current) onChange?.(optValue)
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="sm" className="h-7 text-muted-foreground">
          <MixerHorizontalIcon className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="start" className={className}>
        {options.length > 0 && (
          <DropdownMenuGroup>
            <DropdownMenuLabel>Хайх талбар</DropdownMenuLabel>
            {options.map((opt) => (
              <DropdownMenuCheckboxItem
                key={opt.value}
                checked={current === opt.value}
                onCheckedChange={(next) => handleToggle(opt.value, next)}
              >
                {opt.label}
              </DropdownMenuCheckboxItem>
            ))}
          </DropdownMenuGroup>
        )}
        {onMatchChange && (
          <DropdownMenuGroup>
            <DropdownMenuLabel>Хайх нөхцөл</DropdownMenuLabel>
            <DropdownMenuRadioGroup onValueChange={onMatchChange} value={match ?? "contains"}>
              <DropdownMenuRadioItem value="equals">Тэнцүү</DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="startsWith">Эхэлсэн</DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="endsWith">Төгссөн</DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="contains">Агуулсан</DropdownMenuRadioItem>
            </DropdownMenuRadioGroup>
          </DropdownMenuGroup>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
