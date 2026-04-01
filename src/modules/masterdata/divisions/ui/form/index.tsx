import { DivisionFormData, DivisionFormSchema } from "./schema"
import { LookupSelect } from "@/components/lookup"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import { CompanyAdapter } from "@/modules/masterdata/companies/lookup/CompanyAdapter"
import { CustomerAdapter } from "@/modules/masterdata/customers/lookup/CustomerAdapter"
import { StorageAdapter } from "@/modules/masterdata/storages/lookup/StorageAdapter"
import { zodResolver } from "@hookform/resolvers/zod"
import { useEffect } from "react"
import { useForm } from "react-hook-form"

type Props = {
  id?: string
  entityId?: string
  defaultValues?: DivisionFormData
  isPending?: boolean
  container?: HTMLElement | null
  onSubmit?: (data: DivisionFormData) => void
}

export function DivisionForm({
  id = "DivisionForm",
  entityId,
  defaultValues,
  isPending,
  container,
  onSubmit,
}: Props) {
  const form = useForm<DivisionFormData>({
    resolver: zodResolver(DivisionFormSchema),
    defaultValues: {
      code: "",
      name: "",
      isTrading: false,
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
        onSubmit={form.handleSubmit((data) => onSubmit?.(data))}
      >
        <FormField
          control={form.control}
          name="code"
          disabled={isPending}
          render={({ field }) => (
            <FormItem>
              <FormLabel>Код*</FormLabel>
              <FormControl>
                <Input {...field} />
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
            <FormItem>
              <FormLabel>Нэр*</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="companyId"
          disabled={isPending}
          render={({ field }) => (
            <FormItem>
              <FormLabel>Компани*</FormLabel>
              <FormControl>
                <LookupSelect adapter={CompanyAdapter} container={container} {...field} />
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
            <FormItem>
              <FormLabel>Харилцагч</FormLabel>
              <FormControl>
                <LookupSelect adapter={CustomerAdapter} container={container} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="warehouseId"
          disabled={isPending || !entityId}
          render={({ field }) => (
            <FormItem>
              <FormLabel>Агуулах</FormLabel>
              <FormControl>
                <LookupSelect
                  adapter={StorageAdapter}
                  container={container}
                  {...field}
                  extra={{ division_ids: entityId ? [entityId] : [] }}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="isTrading"
          disabled={isPending}
          render={({ field }) => (
            <FormItem>
              <FormLabel>НК эсэх</FormLabel>
              <FormControl>
                <Switch checked={field.value} onCheckedChange={field.onChange} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </form>
    </Form>
  )
}
