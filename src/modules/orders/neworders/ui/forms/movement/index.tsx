import { MovementOrderFormData, MovementOrderFormSchema } from "./schema"
import DatePicker from "@/components/date-picker"
import { LookupSelect } from "@/components/lookup"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { StorageAdapter } from "@/modules/masterdata/storages/lookup/StorageAdapter"
import { MovementTypeAdapter } from "@/modules/orders/constants/MovementTypeAdapter"
import { PriorityAdapter } from "@/modules/orders/constants/PriorityAdapter"
import { zodResolver } from "@hookform/resolvers/zod"
import { useEffect } from "react"
import { useForm } from "react-hook-form"

type Props = {
  id?: string
  defaultValues?: MovementOrderFormData
  isPending?: boolean
  container?: HTMLElement | null
  onSubmit?: (data: MovementOrderFormData) => void
}

export function MovementOrderForm({
  id = "MovementOrderForm",
  defaultValues,
  isPending,
  container,
  onSubmit,
}: Props) {
  const editMode = !!defaultValues
  const form = useForm<MovementOrderFormData>({
    resolver: zodResolver(MovementOrderFormSchema),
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
          name="movementType"
          disabled={isPending}
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Төрөл*</FormLabel>
              <FormControl>
                <LookupSelect adapter={MovementTypeAdapter} container={container} {...field} />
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
