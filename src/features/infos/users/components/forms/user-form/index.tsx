import { UserFormData, UserFormSchema } from "./schema"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { EmployeeSelect } from "@/features/infos/employees/components/employee-select/EmployeeSelect"
import { EmployeeSelector } from "@/features/infos/employees/components/employee-selector"
import RoleSelector from "@/modules/users/roles/components/RoleSelector"
import { zodResolver } from "@hookform/resolvers/zod"
import React from "react"
import { useForm } from "react-hook-form"

export interface IUserFormProps {
  id: string
  defaultValues?: UserFormData
  isPending: boolean
  onSubmit: (data: UserFormData) => void
  autoFocus?: boolean
}

const UserForm: React.FC<IUserFormProps> = ({ id, defaultValues, isPending, onSubmit, autoFocus }) => {
  const form = useForm<UserFormData>({
    resolver: zodResolver(UserFormSchema),
    defaultValues: defaultValues,
  })

  return (
    <Form {...form}>
      <form id={id} onSubmit={form.handleSubmit((data) => onSubmit(data))} className="space-y-8">
        <FormField
          control={form.control}
          name="name"
          disabled={isPending}
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Нэвтрэх нэр</FormLabel>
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
              <FormLabel>Имэйл</FormLabel>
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
            <FormItem className="flex flex-col">
              <FormLabel>Ажилтан</FormLabel>
              <FormControl>
                <EmployeeSelect {...field} />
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
              <FormLabel>Эрх</FormLabel>
              <FormControl>
                <RoleSelector
                  values={field.value}
                  setValues={field.onChange}
                  className="col-span-3"
                  disabled={isPending}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </form>
    </Form>
  )
}

export default UserForm
