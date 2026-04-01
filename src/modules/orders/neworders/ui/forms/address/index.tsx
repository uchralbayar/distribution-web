import { AddressOrderFormData, AddressOrderFormSchema } from "./schema"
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
  defaultValues?: AddressOrderFormData
  isPending?: boolean
  container?: HTMLElement | null
  onSubmit?: (data: AddressOrderFormData) => void
}

export function AddressOrderForm({
  id = "AddresOrderForm",
  defaultValues,
  isPending,
  container,
  onSubmit,
}: Props) {
  const editMode = !!defaultValues
  const form = useForm<AddressOrderFormData>({
    resolver: zodResolver(AddressOrderFormSchema),
    defaultValues: {
      ...defaultValues,
      date: defaultValues?.date ?? new Date(),
    },
  })

  useEffect(() => {
    if (defaultValues) form.reset(defaultValues)
  }, [defaultValues, form])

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
          name="customerName"
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Харилцагчийн нэр*</FormLabel>
              <FormControl>
                <Input {...field} />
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
              <FormLabel>Харилцагчийн утас*</FormLabel>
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
              <FormLabel>Харилцагчийн хаяг*</FormLabel>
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
