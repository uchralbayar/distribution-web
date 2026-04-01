import { UserFormData, UserFormSchema } from "./schema"
import { LookupSelect } from "@/components/lookup"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import { CompanyAdapter } from "@/modules/masterdata/companies/lookup/CompanyAdapter"
import { CustomerAdapter } from "@/modules/masterdata/customers/lookup/CustomerAdapter"
import { EmployeeAdapter } from "@/modules/masterdata/employees/lookup/EmployeeAdapter"
import { StorageAdapter } from "@/modules/masterdata/storages/lookup/StorageAdapter"
import { RoleAdapter } from "@/modules/users/constants/RoleAdapter"
import { zodResolver } from "@hookform/resolvers/zod"
import { useEffect } from "react"
import { useForm } from "react-hook-form"

type Props = {
  id?: string
  entityId?: string
  defaultValues?: UserFormData
  isPending?: boolean
  container?: HTMLElement | null
  onSubmit?: (data: UserFormData) => void
}

export function UserForm({
  id = "UserForm",
  entityId,
  defaultValues,
  isPending,
  container,
  onSubmit,
}: Props) {
  const form = useForm<UserFormData>({
    resolver: zodResolver(UserFormSchema),
    defaultValues: {
      name: "",
      email: "",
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
          name="name"
          disabled={isPending}
          render={({ field }) => (
            <FormItem>
              <FormLabel>Нэвтрэх нэр*</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="email"
          disabled={isPending}
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Имэйл*</FormLabel>
              <FormControl>
                <Input type="email" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="employeeId"
          disabled={isPending}
          render={({ field }) => (
            <FormItem>
              <FormLabel>Ажилтан</FormLabel>
              <FormControl>
                <LookupSelect adapter={EmployeeAdapter} container={container} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="roles"
          disabled={isPending}
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Эрх*</FormLabel>
              <FormControl>
                <LookupSelect adapter={RoleAdapter} container={container} {...field} multiple />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </form>
    </Form>
  )
}
