import { CustomerFormData, CustomerFormSchema } from "./customer-form-schema"
import LocationBaseFields from "@/components/location-base-field"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { CustomerGroupSelector } from "@/features/infos/customer-groups/components/customer-group-selector"
import { zodResolver } from "@hookform/resolvers/zod"
import { useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import { TagsInput } from "react-tag-input-component"

interface CustomerFormProps {
  data?: CustomerFormData
  isPending: boolean
  onSubmit: (data: CustomerFormData) => void
}

const CustomerForm: React.FC<CustomerFormProps> = ({ data, isPending, onSubmit }) => {
  const isEditMode = !!data
  const form = useForm<CustomerFormData>({
    resolver: zodResolver(CustomerFormSchema),
    defaultValues: isEditMode ? data : {},
  })
  const [selected, setSelected] = useState<string[]>([])

  useEffect(() => {
    if (isEditMode) {
      setSelected(data.phones)
    }
  }, [isEditMode])

  return (
    <Form {...form}>
      <form id="CustomerForm" onSubmit={form.handleSubmit((data) => onSubmit(data))} className="space-y-8">
        <FormField
          control={form.control}
          name="code"
          disabled={isPending}
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Код</FormLabel>
              <FormControl>
                <Input {...field} value={field.value ?? ""} />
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
            <FormItem className="flex flex-col">
              <FormLabel>Нэр</FormLabel>
              <FormControl>
                <Input {...field} value={field.value ?? ""} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="parentName"
          disabled={isPending}
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Овог</FormLabel>
              <FormControl>
                <Input {...field} value={field.value ?? ""} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="registryNumber"
          disabled={isPending}
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Регистрийн дугаар</FormLabel>
              <FormControl>
                <Input {...field} value={field.value ?? ""} />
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

                  console.log(remainingValue)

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
                    value={data ? field.value : selected}
                    onChange={(tags) => {
                      field.onChange(tags)
                    }}
                    placeHolder="Утасны дугаар оруулна уу!"
                    onKeyUp={(e) => {
                      handleInputChange(e)
                      if (e.currentTarget.value.length == 8) {
                        e.currentTarget.value = ""
                      }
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
          name="groupId"
          disabled={isPending}
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Бүлэг</FormLabel>
              <FormControl>
                <CustomerGroupSelector {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <LocationBaseFields isPending={isPending} />
      </form>
    </Form>
  )
}

export default CustomerForm
