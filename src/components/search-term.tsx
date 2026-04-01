import { SearchByPicker } from "./SearchByPicker"
import { Input } from "./ui/input"
import { cn } from "@/lib/utils"

export type SearchTermProps = {
  value?: string
  onChange?: (value: string) => void
  placeholder?: string
  searchBy?: string
  onSearchByChange?: (v: string) => void
  searchByOptions?: { value: string; label: string }[]
  searchMatch?: string | null
  onSearchMatchChange?: (v: string) => void
  className?: string
}

export function SearchTerm(props: SearchTermProps) {
  const {
    value,
    onChange,
    placeholder = "Хайх...",
    searchBy,
    onSearchByChange,
    searchByOptions,
    searchMatch,
    onSearchMatchChange,
    className,
  } = props
  return (
    <div className="flex items-center gap-1">
      <Input
        className={cn("h-8 w-[350px]", className)}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange?.(e.target.value)}
      />

      {searchByOptions?.length || onSearchMatchChange ? (
        <SearchByPicker
          options={searchByOptions ?? []}
          value={searchBy}
          onChange={onSearchByChange}
          match={searchMatch}
          onMatchChange={onSearchMatchChange}
        />
      ) : null}
    </div>
  )
}
