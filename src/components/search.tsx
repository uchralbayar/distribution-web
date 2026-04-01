import { Input } from "./ui/input"
import { cn } from "@/lib/utils"

export type SearchProps = {
  value?: string
  placeholder?: string
  defaultValue?: string
  onChange?: (value: string) => void
  className?: string
}

export const Search: React.FC<SearchProps> = ({
  value,
  placeholder,
  defaultValue,
  onChange,
  className,
}) => {
  return (
    <Input
      className={cn("h-8 w-[400px] xl:w-[450px]", className)}
      value={value}
      placeholder={placeholder}
      onChange={(e) => (onChange ? onChange(e.target.value) : {})}
      defaultValue={defaultValue}
    />
  )
}
