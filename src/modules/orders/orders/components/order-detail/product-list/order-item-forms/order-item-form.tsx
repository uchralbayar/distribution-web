import { ProductResponse } from "../product-schema"
import { OrderItemFormData, OrderItemFormSchema } from "./order-item-form-schema"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import BarcodeSelector from "@/features/barcodes/barcode-select/barcode-selector"
import { zodResolver } from "@hookform/resolvers/zod"
import React from "react"
import { useForm } from "react-hook-form"

interface IProps {
  data?: OrderItemFormData
  isPending: boolean
  onSubmit: (request: OrderItemFormData) => void
}

const OrderItemForm: React.FC<IProps> = ({ data, isPending, onSubmit }) => {
  const isEditMode = !!data
  const form = useForm<OrderItemFormData>({
    resolver: zodResolver(OrderItemFormSchema),
    defaultValues: isEditMode ? data : {},
  })

  return (
    <Form {...form}>
      <form id="OrderItemForm" onSubmit={form.handleSubmit((data) => onSubmit(data))} className="space-y-8">
        <FormField
          control={form.control}
          name="barcodeId"
          disabled={isPending}
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Баркод</FormLabel>
              <FormControl>
                <BarcodeSelector {...field} />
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
              <FormLabel>Тоо ширхэг</FormLabel>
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

export default OrderItemForm
