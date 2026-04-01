import { Search, SearchProps } from "./search"
import { useDebouncedCallback } from "use-debounce"

type Props = {
  placeholder?: string
  defaultValue?: string
  onDebounced?: (value?: string) => void
} & SearchProps

export const SearchQuery: React.FC<Props> = ({ placeholder, defaultValue, onDebounced, ...props }) => {
  const handleSearch = useDebouncedCallback((term) => {
    if (!onDebounced) return
    onDebounced(term)
  }, 500)

  return <Search placeholder={placeholder} onChange={handleSearch} defaultValue={defaultValue} {...props} />
}
