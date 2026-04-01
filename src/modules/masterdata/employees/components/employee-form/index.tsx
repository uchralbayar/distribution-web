import { useGetEmployeeById } from "../../hooks/useGetEmployeeById"
import { EmployeeFormData, EmployeeFormSchema } from "./schema"
import EmployeeFormSkeleton from "./skeleton"
import { LookupSelect } from "@/components/lookup"
import { PhonesInput } from "@/components/phones-input"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { EmployeeTypeAdapter } from "@/modules/masterdata/constants/EmployeeTypeAdapter"
import { CustomerAdapter } from "@/modules/masterdata/customers/lookup/CustomerAdapter"
import { DivisionAdapter } from "@/modules/masterdata/divisions/ui/lookup/DivisionAdapter"
import { zodResolver } from "@hookform/resolvers/zod"
import { useEffect } from "react"
import { useForm } from "react-hook-form"

type Props = {
  id?: string
  defaultValues?: EmployeeFormData
  isPending: boolean
  container?: HTMLElement | null
  onSubmit: (data: EmployeeFormData) => void
}

function EmployeeForm({ id = "EmployeeForm", defaultValues, isPending, container, onSubmit }: Props) {
  const form = useForm<EmployeeFormData>({
    resolver: zodResolver(EmployeeFormSchema),
    defaultValues: defaultValues,
  })

  useEffect(() => {
    if (defaultValues) form.reset(defaultValues)
  }, [defaultValues])

  return (
    <Form {...form}>
      <form
        id={id}
        className="grid flex-1 auto-rows-min gap-4 px-1"
        onSubmit={form.handleSubmit((data) => onSubmit(data))}
      >
        <FormField
          control={form.control}
          name="code"
          disabled={isPending}
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Код</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="firstName"
          disabled={isPending}
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Нэр</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="lastName"
          disabled={isPending}
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Овог</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="phones"
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Утас</FormLabel>
              <FormControl>
                <PhonesInput {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="divisionId"
          disabled={isPending}
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Салбар</FormLabel>
              <FormControl>
                <LookupSelect adapter={DivisionAdapter} container={container} {...field} />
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
                <LookupSelect adapter={CustomerAdapter} container={container} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="types"
          disabled={isPending}
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Төрөл</FormLabel>
              <FormControl>
                <LookupSelect adapter={EmployeeTypeAdapter} container={container} {...field} multiple />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </form>
    </Form>
  )
}

function EditEmployeeForm({ employeeId, ...props }: Props & { employeeId: string }) {
  const { isLoading, error, data } = useGetEmployeeById(employeeId)
  if (isLoading) return <EmployeeFormSkeleton />
  if (error) return <div>Error: {error.message}</div>
  return (
    <EmployeeForm
      defaultValues={data ? { ...data, types: data.types.map((x) => x.id) } : undefined}
      {...props}
    />
  )
}

export { EmployeeForm, EditEmployeeForm }
