import { OtpFormData, OtpFormSchema } from "./schema"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { zodResolver } from "@hookform/resolvers/zod"
import React from "react"
import { useForm } from "react-hook-form"

interface IProps {
  values?: OtpFormData
  isPending: boolean
}

export const ViewOtpForm: React.FC<IProps> = ({ values, isPending }) => {
  const form = useForm<OtpFormData>({
    resolver: zodResolver(OtpFormSchema),
    values: values,
  })

  return (
    <Form {...form}>
      <form className="space-y-8">
        <FormField
          control={form.control}
          name="value"
          disabled={isPending}
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Нэг удаагийн нууц үг</FormLabel>
              <FormControl>
                <Input {...field} readOnly />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </form>
    </Form>
  )
}
