import { TransportFormData, schema } from "./schema"
import { LookupSelect } from "@/components/lookup"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { DriverAdapter } from "@/modules/masterdata/employees/lookup/DriverAdapter"
import { TransportModelAdapter } from "@/modules/masterdata/transport-models/lookup/TransportModelAdapter"
import { zodResolver } from "@hookform/resolvers/zod"
import { useEffect } from "react"
import { useForm } from "react-hook-form"

export interface IProps {
  id?: string
  defaultValues?: TransportFormData
  isPending: boolean
  container?: HTMLElement | null
  onSubmit: (data: TransportFormData) => void
}

export const TransportForm: React.FC<IProps> = ({
  id = "TransportForm",
  defaultValues,
  isPending,
  container,
  onSubmit,
}) => {
  const form = useForm<TransportFormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      number: "",
      tonnage: 0,
      volume: 0,
      ...(defaultValues ?? {}),
    },
  })

  useEffect(() => {
    if (defaultValues) form.reset(defaultValues)
  }, [defaultValues, form])

  return (
    <Form {...form}>
      <form
        id={id}
        className="grid flex-1 auto-rows-min gap-4 px-1"
        onSubmit={form.handleSubmit((data) => onSubmit(data))}
      >
        <FormField
          control={form.control}
          name="number"
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Улсын дугаар*</FormLabel>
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
            <FormItem>
              <FormLabel>Загвар*</FormLabel>
              <FormControl>
                <LookupSelect adapter={TransportModelAdapter} container={container} {...field} />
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
            <FormItem>
              <FormLabel>Жолооч*</FormLabel>
              <FormControl>
                <LookupSelect adapter={DriverAdapter} container={container} {...field} />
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
              <FormLabel>{"Даац (тн)*"}</FormLabel>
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
              <FormLabel>{"Эзлэхүүн (м3)*"}</FormLabel>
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
