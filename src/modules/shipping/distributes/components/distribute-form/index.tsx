import { useGetDistributeById } from "../../hooks/useGetDistributeById"
import { schema, DistributeFormData } from "./schema"
import DistributeFormSkeleton from "./skeleton"
import DatePicker from "@/components/date-picker"
import { LookupSelect } from "@/components/lookup"
import { Checkbox } from "@/components/ui/checkbox"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { TransportAdapter } from "@/features/transports/lookup/TransportAdapter"
import { DistributorAdapter } from "@/modules/masterdata/employees/lookup/DistributorAdapter"
import { zodResolver } from "@hookform/resolvers/zod"
import { useEffect } from "react"
import { useForm } from "react-hook-form"

type Props = {
  id?: string
  data?: DistributeFormData
  isPending: boolean
  container?: HTMLElement | null
  onSubmit: (data: DistributeFormData) => void
}

function DistributeForm({ id = "DistributeForm", data, isPending, container, onSubmit }: Props) {
  const isEditMode = !!data
  const form = useForm<DistributeFormData>({
    resolver: zodResolver(schema),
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
      <form id={id} className="grid flex-1 auto-rows-min gap-4 px-1" onSubmit={form.handleSubmit(onSubmit)}>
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
          name="transportId"
          disabled={isPending}
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Тээврийн хэрэгсэл</FormLabel>
              <FormControl>
                <LookupSelect adapter={TransportAdapter} container={container} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="distributorId"
          disabled={isPending}
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Түгээгч</FormLabel>
              <FormControl>
                <LookupSelect adapter={DistributorAdapter} container={container} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="hasSupportStaff"
          disabled={isPending}
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Туслахтай эсэх?</FormLabel>
              <FormControl>
                <Checkbox checked={field.value} onCheckedChange={field.onChange} disabled={isPending} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        {form.watch("hasSupportStaff") && (
          <FormField
            control={form.control}
            name="supportStaffCount"
            disabled={isPending}
            render={({ field }) => (
              <FormItem className="flex flex-col">
                <FormLabel>Туслахын тоо</FormLabel>
                <FormControl>
                  <Input type="number" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        )}
      </form>
    </Form>
  )
}

function EditDistributeForm({ distributeId, ...props }: Props & { distributeId: string }) {
  const { isLoading, error, data } = useGetDistributeById(distributeId)
  if (isLoading) return <DistributeFormSkeleton />
  if (error) return <div>Error: {error.message}</div>
  return (
    <DistributeForm
      data={{
        number: data?.number,
        date: new Date(data!.date),
        transportId: data!.transportId,
        distributorId: data!.distributorId,
        hasSupportStaff: data!.hasSupportStaff,
        supportStaffCount: data!.supportStaffCount,
      }}
      {...props}
    />
  )
}

export { DistributeForm, EditDistributeForm }
