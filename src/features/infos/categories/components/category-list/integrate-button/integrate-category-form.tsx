import { CategorySelector } from "../../category-selector"
import { IntegrateCategoryData, IntegrateCategoryFormSchema } from "./integrate-brand-form-schema"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { zodResolver } from "@hookform/resolvers/zod"
import { Switch } from "antd"
import React from "react"
import { useForm } from "react-hook-form"
import { z } from "zod"

interface IProps {
  isIntegrating: boolean
  onSubmit: (request: IntegrateCategoryData) => void
}

const IntegrateCategoryForm: React.FC<IProps> = ({ isIntegrating, onSubmit }) => {
  const form = useForm<z.infer<typeof IntegrateCategoryFormSchema>>({
    resolver: zodResolver(IntegrateCategoryFormSchema),
  })

  return (
    <Form {...form}>
      <form id="IntegrateCategoryForm" onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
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
        <FormField
          control={form.control}
          name="parentId"
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Ангилал</FormLabel>
              <FormControl>
                <CategorySelector {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="isActive"
          render={({ field }) => (
            <FormItem className="flex items-center gap-2">
              <FormLabel>Идэвхтэй эсэх</FormLabel>
              <FormControl>
                <Switch defaultChecked={field.value} onChange={field.onChange} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </form>
    </Form>
  )
}

export default IntegrateCategoryForm
