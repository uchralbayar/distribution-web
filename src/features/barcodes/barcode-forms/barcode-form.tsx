import { BarcodeFormData, BarcodeFormSchema } from "./barcode-form-schema"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import ProductSelector from "@/features/products/product-select/product-selector"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"

interface BarcodeFormProps {
  data?: BarcodeFormData
  isPending: boolean
  onSubmit: (data: BarcodeFormData) => void
}

const BarcodeForm: React.FC<BarcodeFormProps> = ({ data, isPending, onSubmit }) => {
  const isEditMode = !!data
  const form = useForm<BarcodeFormData>({
    resolver: zodResolver(BarcodeFormSchema),
    defaultValues: isEditMode ? data : {},
  })

  return (
    <Form {...form}>
      <form id="BarcodeForm" onSubmit={form.handleSubmit((data) => onSubmit(data))} className="space-y-8">
        <FormField
          control={form.control}
          name="barcode"
          disabled={isPending}
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Баркод</FormLabel>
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
          name="productId"
          disabled={isPending}
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Бараа</FormLabel>
              <FormControl>
                <ProductSelector {...field} defaultValue={data?.productId} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="quantity"
          disabled={isPending}
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Тоо хэмжээ</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </form>
    </Form>
  )
}

export default BarcodeForm
