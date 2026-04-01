import { DatePickerWithRange } from "@/components/date-picker-with-range"
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { endOfWeek, startOfWeek } from "date-fns"
import React from "react"
import { UseFormReturn } from "react-hook-form"

interface DateFieldProps {
  form: UseFormReturn<any>
  name: string
  description: string | undefined
  isLoading: boolean
}

export const ParameterFormDateField: React.FC<DateFieldProps> = ({
  name,
  description,
  form,
  isLoading,
}) => {
  const now = new Date()
  const thisWeek = { from: startOfWeek(now), to: endOfWeek(now) }
  return (
    <FormField
      control={form.control}
      name={name}
      disabled={isLoading}
      defaultValue={thisWeek}
      render={({ field }) => (
        <FormItem className="flex flex-col">
          <FormLabel>{description}</FormLabel>
          <FormControl>
            <DatePickerWithRange {...field} />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  )
}
