import { PointFormData, PointFormSchema } from "./point-form-schema"
import LocationBaseFields from "@/components/location-base-field"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import CustomerSelector from "@/features/customers/customer-select/customer-selector"
import { zodResolver } from "@hookform/resolvers/zod"
import { useEffect } from "react"
import { useForm } from "react-hook-form"

export interface IPointFormProps {
  id: string
  customerId?: string
  defaultValues?: PointFormData
  isPending: boolean
  onSubmit: (data: PointFormData) => void
}

export const PointForm: React.FC<IPointFormProps> = ({
  id,
  customerId,
  defaultValues,
  isPending,
  onSubmit,
}) => {
  const form = useForm<PointFormData>({
    resolver: zodResolver(PointFormSchema),
    defaultValues: defaultValues,
  })

  useEffect(() => {
    if (customerId) {
      form.setValue("customerId", customerId)
    }
  }, [customerId, form])

  return (
    <Form {...form}>
      <form id={id} onSubmit={form.handleSubmit((data) => onSubmit(data))} className="space-y-8">
        <FormField
          control={form.control}
          name="code"
          disabled={isPending}
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Код</FormLabel>
              <FormControl>
                <Input {...field} value={field.value ?? ""} />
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
                <Input {...field} value={field.value ?? ""} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        {!customerId ? (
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
        ) : null}
        <LocationBaseFields isPending={isPending} />
      </form>
    </Form>
  )
}
