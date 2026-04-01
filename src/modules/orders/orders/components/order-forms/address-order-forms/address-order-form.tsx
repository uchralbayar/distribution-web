import { useGetOrderById } from "../../../hooks/useGetOrderById"
import { AddressOrderFormData, AddressOrderFormSchema } from "./address-order-form-schema"
import AddressOrderFormSkeleton from "./address-order-form-skeleton"
import DatePicker from "@/components/date-picker"
import { LookupSelect } from "@/components/lookup"
import { PhonesInput } from "@/components/phones-input"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import AddressSelect from "@/features/addresses2/components/address-select"
import { StorageAdapter } from "@/modules/masterdata/storages/lookup/StorageAdapter"
import { PriorityAdapter } from "@/modules/orders/constants/PriorityAdapter"
import { zodResolver } from "@hookform/resolvers/zod"
import { useEffect } from "react"
import { useForm } from "react-hook-form"

type Props = {
  id?: string
  data?: AddressOrderFormData
  isPending: boolean
  container?: HTMLElement | null
  onSubmit: (data: AddressOrderFormData) => void
}

function AddressOrderForm({ id = "AddressOrderForm", data, isPending, container, onSubmit }: Props) {
  const isEditMode = !!data
  const form = useForm<AddressOrderFormData>({
    resolver: zodResolver(AddressOrderFormSchema),
    defaultValues: isEditMode
      ? data
      : {
          date: new Date(),
        },
  })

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
          name="customerName"
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Харилцагчийн нэр</FormLabel>
              <FormControl>
                <Input {...field} value={field.value ?? ""} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="customerPhones"
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Харилцагчийн утас</FormLabel>
              <FormControl>
                <PhonesInput {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="customerAddress"
          disabled={isPending}
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Харилцагчийн хаяг</FormLabel>
              <FormControl>
                <AddressSelect defaultValue={field.value} onValueChange={field.onChange} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="customerNote"
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Харилцагчийн тэмдэглэл</FormLabel>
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

function EditAddressOrderForm({ orderId, ...props }: Props & { orderId: string }) {
  const { isLoading, error, data } = useGetOrderById(orderId)
  if (isLoading) return <AddressOrderFormSkeleton />
  if (error) return <div>Error: {error.message}</div>
  return (
    <AddressOrderForm
      data={{
        number: data!.number,
        date: new Date(data!.date),
        priority: data!.priority.id,
        customerName: data!.customerName,
        customerAddress: {
          aimagId: data!.customerAddress.aimagId,
          soumId: data!.customerAddress.soumId,
          bagId: data!.customerAddress.bagId,
          detail: data!.customerAddress.detail,
        },
        customerPhones: data!.customerPhones,
        customerNote: data!.customerNote,
        resource1: data!.resource1,
        resource2: data!.resource2,
        resource3: data!.resource3,
        createdByStorageId: data!.createdByStorageId,
      }}
      {...props}
    />
  )
}

export { AddressOrderForm, EditAddressOrderForm }
