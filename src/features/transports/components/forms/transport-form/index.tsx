import { TransportFormData, TransportFormSchema } from "./schema"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import DriverSelect from "@/features/drivers/components/DriverSelect"
import TransportModelSelect from "@/features/transport-models/components/TransportModelSelect"
import { zodResolver } from "@hookform/resolvers/zod"
import React from "react"
import { useForm } from "react-hook-form"

export interface ITransportFormProps {
  id: string
  defaultValues?: TransportFormData
  isPending: boolean
  onSubmit: (data: TransportFormData) => void
  autoFocus?: boolean
}

const TransportForm: React.FC<ITransportFormProps> = ({ id, defaultValues, isPending, onSubmit }) => {
  const form = useForm<TransportFormData>({
    resolver: zodResolver(TransportFormSchema),
    defaultValues: defaultValues,
  })

  return (
    <Form {...form}>
      <form id={id} onSubmit={form.handleSubmit((data) => onSubmit(data))} className="space-y-8">
        <FormField
          control={form.control}
          name="number"
          disabled={isPending}
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Улсын дугаар</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="modelId"
          disabled={isPending}
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Тээврийн хэрэгслийн төрөл</FormLabel>
              <FormControl>
                <TransportModelSelect defaultValue={field.value} onValueChange={field.onChange} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="driverId"
          disabled={isPending}
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Жолооч</FormLabel>
              <FormControl>
                <DriverSelect defaultValue={field.value} onValueChange={field.onChange} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="tonnage"
          disabled={isPending}
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Даац /тн/</FormLabel>
              <FormControl>
                <Input type="number" {...field} onChange={(e) => field.onChange(+e.target.value)} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="volume"
          disabled={isPending}
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Эзлэхүүн /м3/</FormLabel>
              <FormControl>
                <Input type="number" {...field} onChange={(e) => field.onChange(+e.target.value)} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </form>
    </Form>
  )
}

export default TransportForm
