import { AddOrderItemFormSchema, AddOrderItemRequest } from "./add-order-item-form-schema"
import { LookupSelect } from "@/components/lookup"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { BarcodeAdapter } from "@/modules/masterdata/barcodes/lookup/BarcodeAdapter"
import { zodResolver } from "@hookform/resolvers/zod"
import React from "react"
import { useForm } from "react-hook-form"
import { z } from "zod"

interface IProps {
  isPending: boolean
  onSubmit: (request: AddOrderItemRequest) => void
}

const AddOrderItemForm: React.FC<IProps> = ({ isPending, onSubmit }) => {
  const form = useForm<z.infer<typeof AddOrderItemFormSchema>>({
    resolver: zodResolver(AddOrderItemFormSchema),
  })

  return (
    <Form {...form}>
      <form id="AddOrderItemForm" onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <FormField
          control={form.control}
          name="barcodeId"
          disabled={isPending}
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Баркод</FormLabel>
              <FormControl>
                <LookupSelect adapter={BarcodeAdapter} {...field} className="max-w-[398px]" />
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

export default AddOrderItemForm
