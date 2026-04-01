"use client"

import { adapter, type EmployeeOption } from "./adapter"
import { LookupSelect } from "@/components/lookup-select"
import { Skeleton } from "@/components/ui/skeleton"
import { cn } from "@/lib/utils"
import React from "react"

export type EmployeeSelectProps = {
  value: string | null | undefined
  onChange: (value: string | null, option?: EmployeeOption | null) => void
  placeholder?: string
  disabled?: boolean
  allowClear?: boolean
  className?: string
  extra?: Record<string, unknown>
}

export const EmployeeSelect = React.forwardRef<HTMLButtonElement, EmployeeSelectProps>(
  ({ value, onChange, placeholder, disabled, allowClear = true, className, extra }, ref) => {
    return (
      <LookupSelect<EmployeeOption>
        ref={ref}
        className={cn("w-full", className)}
        value={value ?? null}
        onChange={(opt) => onChange(opt?.id ?? null, opt ?? null)}
        adapter={adapter}
        placeholder={placeholder}
        disabled={disabled}
        allowClear={allowClear}
        getOptionLabel={(o) => `${o.code} - ${o.name}`}
        renderOption={(o) => (
          <div className="grid grid-cols-[120px,1fr,150px] items-center gap-6">
            <span className="truncate" title={o.code}>
              {o.code}
            </span>
            <span className="truncate" title={o.name}>
              {o.name}
            </span>
            <span className="truncate" title={`${o.divisionCode} - ${o.divisionName}`}>
              {`${o.divisionCode} - ${o.divisionName}`}
            </span>
          </div>
        )}
        renderSkeletonRow={() => (
          <div className="grid grid-cols-[120px,1fr,150px] items-center gap-6">
            <Skeleton className="h-7" />
            <Skeleton className="h-7" />
            <Skeleton className="h-7" />
          </div>
        )}
        extra={extra}
        contentClassName={"w-[580px] min-w-[580px] max-w-[580px] overflow-hidden"}
      />
    )
  }
)

EmployeeSelect.displayName = "EmployeeSelect"
