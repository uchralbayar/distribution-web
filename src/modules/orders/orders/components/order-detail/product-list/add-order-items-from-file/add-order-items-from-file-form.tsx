import {
  AddOrderItemsFromFileFormSchema,
  AddOrderItemsFromFileRequest,
} from "./add-order-items-from-file-form-schema"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { zodResolver } from "@hookform/resolvers/zod"
import React, { useEffect } from "react"
import { useForm } from "react-hook-form"
import { z } from "zod"

interface IProps {
  isPending: boolean
  onSubmit: (request: AddOrderItemsFromFileRequest) => void
}

export const AddOrderItemsFromFileForm: React.FC<IProps> = ({ isPending, onSubmit }) => {
  const form = useForm<z.infer<typeof AddOrderItemsFromFileFormSchema>>({
    resolver: zodResolver(AddOrderItemsFromFileFormSchema),
  })

  return (
    <Form {...form}>
      <form id="AddOrderItemsFromFileForm" onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <FormField
          control={form.control}
          name="file"
          disabled={isPending}
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Файл</FormLabel>
              <FormControl>
                <input type="file" accept=".txt" onChange={(e) => field.onChange(e.target.files?.[0])} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </form>
    </Form>
  )
}
