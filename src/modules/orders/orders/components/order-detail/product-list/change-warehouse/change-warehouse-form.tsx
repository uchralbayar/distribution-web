import { ProductResponse } from "../product-schema"
import { ChangeWarehouseFormSchema, ChangeWarehouseRequest } from "./change-warehouse-form-schema"
import { LookupSelect } from "@/components/lookup"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { GoodsPreparerAdapter } from "@/modules/masterdata/employees/lookup/GoodsPreparerAdapter"
import { StorageAdapter } from "@/modules/masterdata/storages/lookup/StorageAdapter"
import { zodResolver } from "@hookform/resolvers/zod"
import React from "react"
import { useForm } from "react-hook-form"

interface IProps {
  container?: HTMLElement | null
  item: ProductResponse
  isPending: boolean
  onSubmit: (request: ChangeWarehouseRequest) => void
}

const ChangeWarehouseForm: React.FC<IProps> = ({ isPending, item, container, onSubmit }) => {
  const form = useForm<ChangeWarehouseRequest>({
    resolver: zodResolver(ChangeWarehouseFormSchema),
    defaultValues: { storageId: item.storageId, goodsPreparerId: item.goodsPreparerId },
  })

  return (
    <Form {...form}>
      <form id="ChangeWarehouseForm" onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <FormField
          control={form.control}
          name="storageId"
          disabled={isPending}
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Бэлтгэх байршил</FormLabel>
              <FormControl>
                <LookupSelect
                  adapter={StorageAdapter}
                  container={container}
                  value={field.value ?? null}
                  onChange={(v) => field.onChange(v)}
                />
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
                <LookupSelect
                  adapter={GoodsPreparerAdapter}
                  container={container}
                  value={field.value ?? null}
                  onChange={(v) => field.onChange(v)}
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

export default ChangeWarehouseForm
