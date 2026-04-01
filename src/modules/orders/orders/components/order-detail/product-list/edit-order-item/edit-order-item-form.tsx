import { EditOrderItemFormSchema, EditOrderItemRequest } from "./edit-order-item-form-schema"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import BarcodeSelector from "@/features/barcodes/barcode-select/barcode-selector"
import { zodResolver } from "@hookform/resolvers/zod"
import React from "react"
import { useForm } from "react-hook-form"
import { z } from "zod"

interface IProps {
  isPending: boolean
  item: EditOrderItemRequest
  onSubmit: (request: EditOrderItemRequest) => void
}

const EditOrderItemForm: React.FC<IProps> = ({ isPending, item, onSubmit }) => {
  const form = useForm<z.infer<typeof EditOrderItemFormSchema>>({
    resolver: zodResolver(EditOrderItemFormSchema),
    defaultValues: { barcodeId: item.barcodeId, quantity: item.quantity.toString() },
  })

  return (
    <Form {...form}>
      <form id="EditOrderItemForm" onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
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

export default EditOrderItemForm
