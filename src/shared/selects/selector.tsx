import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

type Props = {
  value?: string
  onChange?: (value?: string) => void
  placeholder?: string
  options: {
    value: string
    label: string
    description?: string
    disabled?: boolean
  }[]
}

export function Selector({ value, onChange, placeholder = "Сонгох", options }: Props) {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger>
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent>
        {options.map((o) => (
          <SelectItem key={o.value} value={o.value} disabled={o.disabled}>
            <div className="flex flex-col">
              <span>{o.label}</span>
              {o.description ? (
                <span className="text-xs text-muted-foreground">{o.description}</span>
              ) : null}
            </div>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
