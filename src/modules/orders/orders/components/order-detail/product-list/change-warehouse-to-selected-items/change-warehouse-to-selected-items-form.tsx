import {
  ChangeWarehouseToSelectedItemsFormSchema,
  ChangeWarehouseToSelectedItemsRequest,
} from "./change-warehouse-to-selected-items-form-schema"
import { LookupSelect } from "@/components/lookup"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { GoodsPreparerAdapter } from "@/modules/masterdata/employees/lookup/GoodsPreparerAdapter"
import { StorageAdapter } from "@/modules/masterdata/storages/lookup/StorageAdapter"
import { zodResolver } from "@hookform/resolvers/zod"
import React from "react"
import { useForm } from "react-hook-form"
import { z } from "zod"

interface IProps {
  container?: HTMLElement | null
  isPending: boolean
  onSubmit: (request: ChangeWarehouseToSelectedItemsRequest) => void
}

const ChangeWarehouseToSelectedItemsForm: React.FC<IProps> = ({ isPending, container, onSubmit }) => {
  const form = useForm<z.infer<typeof ChangeWarehouseToSelectedItemsFormSchema>>({
    resolver: zodResolver(ChangeWarehouseToSelectedItemsFormSchema),
  })

  return (
    <Form {...form}>
      <form
        id="ChangeWarehouseToSelectedItemsForm"
        onSubmit={form.handleSubmit(onSubmit)}
        className="space-y-8"
      >
        <FormField
          control={form.control}
          name="storageId"
          disabled={isPending}
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Бэлтгэх байршил</FormLabel>
              <FormControl>
                <LookupSelect adapter={StorageAdapter} container={container} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="goodsPreparerId"
          disabled={isPending}
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Бараа бэлтгэгч</FormLabel>
              <FormControl>
                <LookupSelect adapter={GoodsPreparerAdapter} container={container} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </form>
    </Form>
  )
}

export default ChangeWarehouseToSelectedItemsForm
