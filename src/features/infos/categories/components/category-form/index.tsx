import { CategorySelector } from "../category-selector"
import { CategoryFormData, CategoryFormSchema } from "./schema"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Input, Switch } from "antd"
import { useForm } from "react-hook-form"

export interface ICategoryFormProps {
  id: string
  defaultValues?: CategoryFormData
  isPending: boolean
  onSubmit: (data: CategoryFormData) => void
}

export const CategoryForm: React.FC<ICategoryFormProps> = ({ id, defaultValues, isPending, onSubmit }) => {
  const form = useForm<CategoryFormData>({
    resolver: zodResolver(CategoryFormSchema),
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
          name="parentId"
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Ангилал</FormLabel>
              <FormControl>
                <CategorySelector {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="isActive"
          render={({ field }) => (
            <FormItem className="flex items-center gap-2">
              <FormLabel>Идэвхтэй эсэх</FormLabel>
              <FormControl>
                <Switch defaultChecked={field.value} onChange={field.onChange} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </form>
    </Form>
  )
}
