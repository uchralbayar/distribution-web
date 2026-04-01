import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import React from "react"
import { UseFormReturn } from "react-hook-form"

interface TextFieldProps {
  form: UseFormReturn<any>
  name: string
  description: string | undefined
  isLoading: boolean
}

export const ParameterFormTextField: React.FC<TextFieldProps> = ({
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
            <Input placeholder={"Текст оруулна уу..."} {...field} />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  )
}
