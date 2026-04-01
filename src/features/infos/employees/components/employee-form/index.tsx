import EmployeeTypesChooser from "../employee-types-chooser"
import { EmployeeFormData, EmployeeFormSchema } from "./schema"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import CustomerSelector from "@/features/customers/customer-select/customer-selector"
import DivisionSelector from "@/features/divisions/division-select/division-selector"
import { zodResolver } from "@hookform/resolvers/zod"
import { useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import { TagsInput } from "react-tag-input-component"

export interface IEmployeeFormProps {
  id: string
  defaultValues?: EmployeeFormData
  isPending: boolean
  onSubmit: (data: EmployeeFormData) => void
}

export const EmployeeForm: React.FC<IEmployeeFormProps> = ({ id, defaultValues, isPending, onSubmit }) => {
  const isEditMode = !!defaultValues
  const form = useForm<EmployeeFormData>({
    resolver: zodResolver(EmployeeFormSchema),
    defaultValues: defaultValues,
  })
  const [selected, setSelected] = useState<string[]>([])

  useEffect(() => {
    if (isEditMode) {
      setSelected(defaultValues.phones)
    }
  }, [isEditMode])

  return (
    <Form {...form}>
      <form id={id} onSubmit={form.handleSubmit((data) => onSubmit(data))} className="space-y-8">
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
          render={({ field }) => {
            const handleInputChange = (e: React.KeyboardEvent<HTMLInputElement>) => {
              let value = e.currentTarget.value.replace(/\D/g, "")

              if (/[a-zA-Z\u0400-\u04FF]/.test(e.currentTarget.value)) {
                value = ""
                e.currentTarget.value = ""
                return
              }

              if (value.length > 8) {
                value = ""
                e.currentTarget.value = ""
              } else {
                if (value.length == 8) {
                  const newTags = [...selected]
                  let remainingValue = value

                  while (remainingValue.length >= 8) {
                    const tag = remainingValue.slice(0, 8)
                    newTags.push(tag)
                    remainingValue = remainingValue.slice(8)
                  }

                  setSelected(newTags)
                  field.onChange(newTags)
                }
              }
            }
            return (
              <FormItem className="flex flex-col">
                <FormLabel>Утас</FormLabel>
                <FormControl>
                  <TagsInput
                    value={defaultValues ? field.value : selected}
                    onChange={(tags) => {
                      if (!tags.length) {
                        setSelected([])
                      }
                      field.onChange(tags)
                    }}
                    placeHolder="Утасны дугаар оруулна уу!"
                    onKeyUp={(e) => {
                      handleInputChange(e)
                      if (e.currentTarget.value.length == 8) {
                        e.currentTarget.value = ""
                      }
                    }}
                    classNames={{
                      input: "dark:text-black dark:bg-white",
                      tag: "text-black",
                    }}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )
          }}
        />
        <FormField
          control={form.control}
          name="divisionId"
          disabled={isPending}
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Салбар</FormLabel>
              <FormControl>
                <DivisionSelector {...field} />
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
                <CustomerSelector {...field} />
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
                <EmployeeTypesChooser
                  values={field.value}
                  setValues={field.onChange}
                  className="col-span-3"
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
