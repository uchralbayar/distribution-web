import { useGetOrderById } from "../../../hooks/useGetOrderById"
import { ChannelOrderFormData, ChannelOrderFormSchema } from "./channel-order-form-schema"
import ChannelOrderFormSkeleton from "./channel-order-form-skeleton"
import DatePicker from "@/components/date-picker"
import { LookupSelect } from "@/components/lookup"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import PrioritySelect from "@/features/constants/components/PrioritySelect"
import { PointSelector } from "@/features/infos/points/components/point-selector"
import { CustomerPointAdapter } from "@/modules/masterdata/customer-points/lookup/CustomerPointAdapter"
import { CustomerAdapter } from "@/modules/masterdata/customers/lookup/CustomerAdapter"
import { StorageAdapter } from "@/modules/masterdata/storages/lookup/StorageAdapter"
import { PriorityAdapter } from "@/modules/orders/constants/PriorityAdapter"
import { zodResolver } from "@hookform/resolvers/zod"
import { useEffect, useState } from "react"
import { useForm } from "react-hook-form"

type Props = {
  id?: string
  data?: ChannelOrderFormData
  isPending: boolean
  container?: HTMLElement | null
  onSubmit: (data: ChannelOrderFormData) => void
}

function ChannelOrderForm({ id = "ChannelOrderForm", data, isPending, container, onSubmit }: Props) {
  const isEditMode = !!data
  const form = useForm<ChannelOrderFormData>({
    resolver: zodResolver(ChannelOrderFormSchema),
    defaultValues: isEditMode
      ? data
      : {
          date: new Date(),
        },
  })
  const [customerId, setCustomerId] = useState<string>("")

  useEffect(() => {
    if (data) form.reset(data)
  }, [data, form])

  return (
    <Form {...form}>
      <form
        id={id}
        onSubmit={form.handleSubmit((data) => onSubmit(data))}
        className="grid flex-1 auto-rows-min gap-4 px-1"
      >
        {isEditMode && (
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
              <FormLabel>Огноо</FormLabel>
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
              <FormLabel>Чухалын зэрэг</FormLabel>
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
              <FormLabel>Харилцагч</FormLabel>
              <FormControl>
                <LookupSelect
                  adapter={CustomerAdapter}
                  container={container}
                  {...field}
                  onChange={(value) => {
                    field.onChange(value)
                    setCustomerId(value ?? "")
                  }}
                />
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
                <FormLabel>Харилцагчийн цэг</FormLabel>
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
              <FormLabel>Үүсгэж буй байршил</FormLabel>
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

function EditChannelOrderForm({ orderId, ...props }: Props & { orderId: string }) {
  const { isLoading, error, data } = useGetOrderById(orderId)
  if (isLoading) return <ChannelOrderFormSkeleton />
  if (error) return <div>Error: {error.message}</div>
  return (
    <ChannelOrderForm
      data={{
        number: data!.number,
        date: new Date(data!.date),
        priority: data!.priority.id,
        customerId: data!.customerId!,
        customerPointId: data!.customerPointId ?? undefined,
        customerNote: data!.customerNote,
        createdByStorageId: data!.createdByStorageId!,
      }}
      {...props}
    />
  )
}

export { ChannelOrderForm, EditChannelOrderForm }
