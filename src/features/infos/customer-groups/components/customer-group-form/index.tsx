import { CustomerGroupSelector } from "../customer-group-selector"
import { CustomerGroupFormData, CustomerGroupFormSchema } from "./schema"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Input } from "antd"
import { useForm } from "react-hook-form"

export interface ICustomerGroupFormProps {
  id: string
  defaultValues?: CustomerGroupFormData
  isPending: boolean
  onSubmit: (data: CustomerGroupFormData) => void
}

export const CustomerGroupForm: React.FC<ICustomerGroupFormProps> = ({
  id,
  defaultValues,
  isPending,
  onSubmit,
}) => {
  const form = useForm<CustomerGroupFormData>({
    resolver: zodResolver(CustomerGroupFormSchema),
    defaultValues: defaultValues,
  })

  return (
    <Form {...form}>
      <form id={id} onSubmit={form.handleSubmit((data) => onSubmit(data))} className="space-y-8">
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
          name="parentId"
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Харилцагчийн бүлэг</FormLabel>
              <FormControl>
                <CustomerGroupSelector {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </form>
    </Form>
  )
}
