"use client"

import { Badge } from "./ui/badge"
import { Button } from "@/components/ui/button"
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem } from "@/components/ui/command"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { cn } from "@/lib/utils"
import { Check, ChevronsUpDown } from "lucide-react"
import * as React from "react"

type PropsType = {
  datas: { value: string; label: string }[]
  values: string[]
  setValues: (newValues: string[]) => void
  className?: string
  disabled?: boolean
}

export function ComboboxMultiple({ datas, values, setValues, className, disabled }: PropsType) {
  const [open, setOpen] = React.useState(false)

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className={cn("h-auto justify-between font-normal", className)}
          disabled={disabled}
        >
          {values.length > 0 ? (
            <div className="space-x-1 space-y-1">
              {values.map((value) => (
                <Badge key={value} variant="secondary" className="rounded-sm px-1 font-normal">
                  {datas.find((data) => data.value.toLowerCase() === value)?.label}
                </Badge>
              ))}
            </div>
          ) : (
            "Сонгоно уу..."
          )}
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-full p-0" align="start">
        <Command>
          {/* <CommandInput placeholder="Хайлт..." /> */}
          <CommandEmpty>Хоосон байна.</CommandEmpty>
          <CommandGroup>
            {datas.map((data) => (
              <CommandItem
                key={data.value}
                value={data.value.toString()}
                onSelect={(currentValue) => {
                  if (values.some((value) => value === currentValue)) {
                    setValues(values.filter((value) => value !== currentValue))
                  } else {
                    setValues([...values, currentValue])
                  }
                  setOpen(false)
                }}
              >
                <Check
                  className={cn(
                    "mr-2 h-4 w-4",
                    values.some((value) => value === data.value.toLowerCase()) ? "opacity-100" : "opacity-0"
                  )}
                />
                {data.label}
              </CommandItem>
            ))}
          </CommandGroup>
        </Command>
      </PopoverContent>
    </Popover>
  )
}
