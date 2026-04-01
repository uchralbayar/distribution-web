import { PackageResponse } from "../package-schema"
import { SetTariffFormSchema, SetTariffFromData } from "./set-tariff-form-schema"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { zodResolver } from "@hookform/resolvers/zod"
import React from "react"
import { useForm } from "react-hook-form"

interface IProps {
  isPending: boolean
  item: PackageResponse
  onSubmit: (request: SetTariffFromData) => void
}

const SetTariffForm: React.FC<IProps> = ({ isPending, item, onSubmit }) => {
  const form = useForm<SetTariffFromData>({
    resolver: zodResolver(SetTariffFormSchema),
    defaultValues: { tariff: item.tariff.toString() },
  })

  return (
    <Form {...form}>
      <form id="SetTariffForm" onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <FormField
          control={form.control}
          name="tariff"
          disabled={isPending}
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Тариф</FormLabel>
              <FormControl>
                <Input type="number" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </form>
    </Form>
  )
}

export default SetTariffForm
