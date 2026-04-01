import { CustomerFormData, schema } from "./schema"
import LocationBaseFields from "@/components/location-base-field"
import CustomerFormSkeleton from "./skeleton"
import { useGetCustomerById } from "../../hooks/useGetCustomerById"
import { LookupSelect } from "@/components/lookup"
import { PhonesInput } from "@/components/phones-input"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { CustomerGroupAdapter } from "@/modules/masterdata/customer-groups/lookup/CustomerGroupAdapter"
import { zodResolver } from "@hookform/resolvers/zod"
import { useEffect } from "react"
import { useForm } from "react-hook-form"

type Props = {
  id: string
  data?: CustomerFormData
  isPending: boolean
  container?: HTMLElement | null
  onSubmit: (data: CustomerFormData) => void
}

export function CustomerForm({ id = "CustomerForm", data, isPending, container, onSubmit }: Props) {
  const form = useForm<CustomerFormData>({
    resolver: zodResolver(schema),
    defaultValues: data,
  })

  useEffect(() => {
    if (data) form.reset(data)
  }, [data, form])

  return (
    <Form {...form}>
      <form id={id} onSubmit={form.handleSubmit((data) => onSubmit(data))} className="grid flex-1 auto-rows-min gap-4 px-1">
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
        <FormField
          control={form.control}
          name="parentName"
          disabled={isPending}
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Овог</FormLabel>
              <FormControl>
                <Input {...field} value={field.value ?? ""} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="registryNumber"
          disabled={isPending}
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Регистрийн дугаар</FormLabel>
              <FormControl>
                <Input {...field} value={field.value ?? ""} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="phones"
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Утас</FormLabel>
              <FormControl>
                <PhonesInput {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="groupId"
          disabled={isPending}
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Бүлэг</FormLabel>
              <FormControl>
                <LookupSelect adapter={CustomerGroupAdapter} container={container} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <LocationBaseFields isPending={isPending} />
      </form>
    </Form>
  )
}

export function EditCustomerForm({ customerId, ...props }: Props & { customerId: string }) {
  const { isLoading, error, data } = useGetCustomerById(customerId)
  if (isLoading) return <CustomerFormSkeleton />
  if (error) return <div>Error: {error.message}</div>
  return <CustomerForm data={data} {...props} />
}
