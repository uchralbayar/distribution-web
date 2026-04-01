import { Input } from "../ui/input"
import { useSearchParams, usePathname, useRouter } from "next/navigation"
import { useDebouncedCallback } from "use-debounce"

interface IProps {
  placeholder?: string
}

export const DataTableSearch: React.FC<IProps> = ({ placeholder }) => {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const handleSearch = useDebouncedCallback((term) => {
    const params = new URLSearchParams(searchParams.toString())

    if (term) {
      params.set("search_term", term)
    } else {
      params.delete("search_term")
    }

    if (params.has("page")) {
      params.set("page", "1")
    }

    router.replace(`${pathname}?${params.toString()}`)
  }, 500)

  return (
    <Input
      className="h-8 w-[300px] xl:w-[350px]"
      placeholder={placeholder}
      onChange={(e) => handleSearch(e.target.value)}
      defaultValue={searchParams.get("search_term")?.toString()}
    />
  )
}
