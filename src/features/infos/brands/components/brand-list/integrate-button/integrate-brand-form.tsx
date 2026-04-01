import { IntegrateBrandData, IntegrateBrandFormSchema } from "./integrate-brand-form-schema"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { zodResolver } from "@hookform/resolvers/zod"
import React from "react"
import { useForm } from "react-hook-form"
import { z } from "zod"

interface IProps {
  isIntegrating: boolean
  onSubmit: (request: IntegrateBrandData) => void
}

const IntegrateBrandForm: React.FC<IProps> = ({ isIntegrating, onSubmit }) => {
  const form = useForm<z.infer<typeof IntegrateBrandFormSchema>>({
    resolver: zodResolver(IntegrateBrandFormSchema),
  })

  return (
    <Form {...form}>
      <form id="IntegrateBrandForm" onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <FormField
          control={form.control}
          name="code"
          disabled={isIntegrating}
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Код</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="name"
          disabled={isIntegrating}
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Нэр</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </form>
    </Form>
  )
}

export default IntegrateBrandForm
