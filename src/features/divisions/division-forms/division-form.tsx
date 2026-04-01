import { DivisionFormData, DivisionFormSchema } from "./division-form-schema"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import CompanySelector from "@/features/companies/company-select/company-selector"
import CustomerSelector from "@/features/customers/customer-select/customer-selector"
import { zodResolver } from "@hookform/resolvers/zod"
import React from "react"
import { useForm } from "react-hook-form"

interface IProps {
  data?: DivisionFormData
  isPending: boolean
  onSubmit: (request: DivisionFormData) => void
}

const DivisionForm: React.FC<IProps> = ({ data, isPending, onSubmit }) => {
  const isEditMode = !!data
  const form = useForm<DivisionFormData>({
    resolver: zodResolver(DivisionFormSchema),
    defaultValues: isEditMode ? data : {},
  })

  return (
    <Form {...form}>
      <form id="DivisionForm" onSubmit={form.handleSubmit((data) => onSubmit(data))} className="space-y-8">
        <FormField
          control={form.control}
          name="code"
          disabled={isPending}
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
          disabled={isPending}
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
          name="companyId"
          disabled={isPending}
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Компани</FormLabel>
              <FormControl>
                <CompanySelector {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="customerId"
          disabled={isPending}
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Харилцагч</FormLabel>
              <FormControl>
                <CustomerSelector {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="isWarehouse"
          disabled={isPending}
          defaultValue={false}
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Агуулах эсэх</FormLabel>
              <FormControl>
                <Switch checked={field.value} onCheckedChange={field.onChange} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </form>
    </Form>
  )
}

export default DivisionForm
