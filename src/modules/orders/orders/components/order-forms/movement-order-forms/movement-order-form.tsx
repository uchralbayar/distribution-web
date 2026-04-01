import { useGetOrderById } from "../../../hooks/useGetOrderById"
import { MovementOrderFormData, MovementOrderFormSchema } from "./movement-order-form-schema"
import MovementOrderFormSkeleton from "./movement-order-form-skeleton"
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
  data?: MovementOrderFormData
  isPending: boolean
  container?: HTMLElement | null
  onSubmit: (data: MovementOrderFormData) => void
}

function MovementOrderForm({ id = "MovementOrderForm", data, isPending, container, onSubmit }: Props) {
  const isEditMode = !!data
  const form = useForm<MovementOrderFormData>({
    resolver: zodResolver(MovementOrderFormSchema),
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
          name="type"
          disabled={isPending}
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Төрөл</FormLabel>
              <FormControl>
                <LookupSelect adapter={MovementTypeAdapter} container={container} {...field} />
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

function EditMovementOrderForm({ orderId, ...props }: Props & { orderId: string }) {
  const { isLoading, error, data } = useGetOrderById(orderId)
  if (isLoading) return <MovementOrderFormSkeleton />
  if (error) return <div>Error: {error.message}</div>
  return (
    <MovementOrderForm
      data={{
        number: data!.number,
        date: new Date(data!.date),
        type: data!.movementType!.id,
        priority: data!.priority.id,
        resource1: data!.resource1,
        resource2: data!.resource2,
        resource3: data!.resource3,
        createdByStorageId: data!.createdByStorageId!,
      }}
      {...props}
    />
  )
}

export { MovementOrderForm, EditMovementOrderForm }
