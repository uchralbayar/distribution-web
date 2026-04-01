import { TransportPriceFormData } from "../../types/form"
import { TransportPriceResponse } from "../../types/response"
import { schema } from "./schema"
import RHFInput from "@/components/hook-form/rhf-textfield"
import { LookupSelect } from "@/components/lookup"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { OrderTypeAdapter } from "@/modules/orders/constants/OrderTypeAdapter"
import { PriorityAdapter } from "@/modules/orders/constants/PriorityAdapter"
import { zodResolver } from "@hookform/resolvers/zod"
import { useMemo } from "react"
import { useForm } from "react-hook-form"

interface Props {
  editD?: TransportPriceResponse
  onSubmit: (data: TransportPriceFormData) => void
}

export default function CreateTransportPriceForm({ onSubmit, editD }: Readonly<Props>) {
  const defaultValues = useMemo(
    () => ({
      orderType: editD?.orderType.id ?? null,
      orderPriority: editD?.orderPriority.id ?? null,
      beginDate: editD?.beginDate ?? "",
      shippingAmount: editD?.shippingAmount ?? 0,
      distributingAmount: editD?.distributingAmount ?? 0,
    }),
    [editD]
  )

  const form = useForm<TransportPriceFormData>({
    resolver: zodResolver(schema),
    defaultValues,
  })

  return (
    <Form {...form}>
      <form
        id="CreateTransportPriceForm"
        className="grid flex-1 auto-rows-min gap-4 px-1"
        onSubmit={form.handleSubmit((data) =>
          editD ? onSubmit({ ...data, id: editD.id }) : onSubmit(data)
        )}
      >
        <FormField
          control={form.control}
          name="orderType"
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Түгээлтийн төрөл</FormLabel>
              <FormControl>
                <LookupSelect adapter={OrderTypeAdapter} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="orderPriority"
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Чухлын зэрэг</FormLabel>
              <FormControl>
                <LookupSelect adapter={PriorityAdapter} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <RHFInput name="beginDate" label="Мөрдөгдөх огноо" type="date" placeholder="YYYY-MM-DD" />
        <RHFInput
          name="shippingAmount"
          label="Тээврийн тариф"
          type="currency"
          placeholder="Тээврийн тариф оруулна уу"
        />
        <RHFInput
          name="distributingAmount"
          label="Ачигч, түгээгчийн тариф"
          type="currency"
          placeholder="Ачигч, түгээгчийн тариф оруулна уу"
        />
      </form>
    </Form>
  )
}
