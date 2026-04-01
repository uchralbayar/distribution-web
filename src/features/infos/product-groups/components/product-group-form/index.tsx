import { ProductGroupSelector } from "../product-group-selector"
import { ProductGroupFormData, ProductGroupFormSchema } from "./schema"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Input } from "antd"
import { useForm } from "react-hook-form"

export interface IProductGroupFormProps {
  id: string
  defaultValues?: ProductGroupFormData
  isPending: boolean
  onSubmit: (data: ProductGroupFormData) => void
}

export const ProductGroupForm: React.FC<IProductGroupFormProps> = ({
  id,
  defaultValues,
  isPending,
  onSubmit,
}) => {
  const form = useForm<ProductGroupFormData>({
    resolver: zodResolver(ProductGroupFormSchema),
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
              <FormLabel>Барааны бүлэг</FormLabel>
              <FormControl>
                <ProductGroupSelector {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </form>
    </Form>
  )
}
