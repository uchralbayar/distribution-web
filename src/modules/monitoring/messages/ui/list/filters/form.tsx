"use client"

import { MessageFilterParams } from "./schema"
import { resetKeys } from "./utils"
import { DatePickerWithRange } from "@/components/date-picker-with-range"
import { SearchTerm } from "@/components/search-term"
import { useFilterForm } from "@/hooks/useFilterForm"
import { toISO } from "@/lib/date-range"

type Props = {
  value: MessageFilterParams
  onChange: (params: MessageFilterParams) => void
}

export function MessageFilterForm({ value, onChange }: Props) {
  const { params, setField, setMany } = useFilterForm<MessageFilterParams>(value, onChange, { resetKeys })
  return (
    <div className="flex items-center gap-4">
      <DatePickerWithRange
        defaultValue={{
          from: params.begin_date ? new Date(params.begin_date) : undefined,
          to: params.end_date ? new Date(params.end_date) : undefined,
        }}
        onChange={(value) => {
          setMany({ begin_date: toISO(value?.from), end_date: toISO(value?.to) } as any)
        }}
      />
      <SearchTerm value={params.type} placeholder="Type" onChange={(v) => setField("type", v)} />
      <SearchTerm
        value={params.json_path}
        placeholder="JsonPath"
        onChange={(v) => setField("json_path", v)}
      />
      <SearchTerm
        value={params.json_value}
        placeholder="JsonValue"
        onChange={(v) => setField("json_value", v)}
      />
    </div>
  )
}
