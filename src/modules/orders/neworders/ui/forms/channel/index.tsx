import { ChannelOrderFormData, ChannelOrderFormSchema } from "./schema"
import DatePicker from "@/components/date-picker"
import { LookupSelect } from "@/components/lookup"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { CustomerPointAdapter } from "@/modules/masterdata/customer-points/lookup/CustomerPointAdapter"
import { CustomerAdapter } from "@/modules/masterdata/customers/lookup/CustomerAdapter"
import { StorageAdapter } from "@/modules/masterdata/storages/lookup/StorageAdapter"
import { PriorityAdapter } from "@/modules/orders/constants/PriorityAdapter"
import { zodResolver } from "@hookform/resolvers/zod"
import { useEffect } from "react"
import { useForm } from "react-hook-form"

type Props = {
  id?: string
  defaultValues?: ChannelOrderFormData
  isPending?: boolean
  container?: HTMLElement | null
  onSubmit?: (data: ChannelOrderFormData) => void
}

export function ChannelOrderForm({
  id = "ChannelOrderForm",
  defaultValues,
  isPending,
  container,
  onSubmit,
}: Props) {
  const editMode = !!defaultValues
  const form = useForm<ChannelOrderFormData>({
    resolver: zodResolver(ChannelOrderFormSchema),
    defaultValues: {
      ...defaultValues,
      date: defaultValues?.date ?? new Date(),
    },
  })

  useEffect(() => {
    if (defaultValues) form.reset(defaultValues)
  }, [defaultValues, form])

  const customerId = form.watch("customerId")

  return (
    <Form {...form}>
      <form
        id={id}
        onSubmit={form.handleSubmit((data) => onSubmit?.(data))}
        className="grid flex-1 auto-rows-min gap-4 px-1"
      >
        {editMode && (
          <FormField
            control={form.control}
            name="number"
            render={({ field }) => (
              <FormItem className="flex flex-col">
                <FormLabel>Дугаар</FormLabel>
                <FormControl>
                  <Input {...field} readOnly />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        )}
        <FormField
          control={form.control}
          name="date"
          disabled={isPending}
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Огноо*</FormLabel>
              <FormControl>
                <DatePicker {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="priority"
          disabled={isPending}
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Чухалын зэрэг*</FormLabel>
              <FormControl>
                <LookupSelect adapter={PriorityAdapter} container={container} {...field} />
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
              <FormLabel>Харилцагч*</FormLabel>
              <FormControl>
                <LookupSelect adapter={CustomerAdapter} container={container} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        {customerId && (
          <FormField
            control={form.control}
            name="customerPointId"
            disabled={isPending}
            render={({ field }) => (
              <FormItem className="flex flex-col">
                <FormLabel>Харилцагчийн цэг*</FormLabel>
                <FormControl>
                  <LookupSelect
                    adapter={CustomerPointAdapter}
                    extra={{ customer_id: customerId }}
                    container={container}
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        )}
        <FormField
          control={form.control}
          name="customerNote"
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Тэмдэглэл</FormLabel>
              <FormControl>
                <Input {...field} value={field.value ?? ""} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="createdByStorageId"
          disabled={isPending}
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Үүсгэж буй байршил*</FormLabel>
              <FormControl>
                <LookupSelect adapter={StorageAdapter} container={container} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </form>
    </Form>
  )
}
