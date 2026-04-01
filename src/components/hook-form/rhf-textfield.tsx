import {
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { useFormContext } from "react-hook-form"

type Props = Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> & {
  type?: React.InputHTMLAttributes<HTMLInputElement>["type"] | "currency"
  name: string
  desc?: boolean
  label: string
}

export default function RHFInput({ name, desc, label, ...other }: Props) {
  const { control } = useFormContext()
  const isNumber = other.type === "number"
  const isCurrency = other.type === "currency"
  const inputType = isCurrency ? "text" : other.type

  const formatCurrency = (value: string | number | null) => {
    if (value === null || value === undefined || value === "") return ""
    const numeric = Number(value)
    if (Number.isNaN(numeric)) return ""
    return new Intl.NumberFormat().format(numeric)
  }

  const normalizeCurrency = (value: string) => {
    const digitsOnly = value.replaceAll(/\D/g, "")
    if (!digitsOnly) return null
    const numeric = Number(digitsOnly)
    return Number.isNaN(numeric) ? null : numeric
  }
  const inputValue = (value: string | number | null) => {
    if (isNumber) return value ?? ""
    if (isCurrency) return formatCurrency(value ?? "")
    return value ?? ""
  }
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem>
          <FormLabel className="text-gray-500">{label}</FormLabel>
          <FormControl>
            <Input
              {...field}
              {...other}
              type={inputType}
              value={inputValue(field.value)}
              onChange={(event) => {
                if (isCurrency) {
                  const raw = event.target.value
                  const next = normalizeCurrency(raw)
                  field.onChange(next)
                } else if (isNumber) {
                  const raw = event.target.value
                  const next = raw === "" ? null : Number(raw)
                  field.onChange(Number.isNaN(next) ? null : next)
                } else {
                  field.onChange(event)
                }
                other.onChange?.(event)
              }}
            />
          </FormControl>
          <FormDescription className="-mt-1 ml-2">{desc ? `(${other.placeholder})` : null}</FormDescription>
          <FormMessage className="-mt-3" />
        </FormItem>
      )}
    />
  )
}
