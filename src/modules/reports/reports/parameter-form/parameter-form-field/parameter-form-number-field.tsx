import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import React from "react"
import { UseFormReturn } from "react-hook-form"

interface NumberFieldProps {
  form: UseFormReturn<any>
  name: string
  description: string | undefined
  isLoading: boolean
}

export const ParameterFormNumberField: React.FC<NumberFieldProps> = ({
  name,
  description,
  form,
  isLoading,
}) => {
  return (
    <FormField
      control={form.control}
      name={name}
      disabled={isLoading}
      render={({ field }) => (
        <FormItem className="flex flex-col">
          <FormLabel>{description}</FormLabel>
          <FormControl>
            <Input {...field} />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  )
}
