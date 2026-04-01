import { ProductResponse } from "../product-schema"
import { SetVolumeFormSchema, SetVolumeFromData } from "./set-volume-form-schema"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { zodResolver } from "@hookform/resolvers/zod"
import React from "react"
import { useForm } from "react-hook-form"

interface IProps {
  isPending: boolean
  item: ProductResponse
  onSubmit: (request: SetVolumeFromData) => void
}

const SetVolumeForm: React.FC<IProps> = ({ isPending, item, onSubmit }) => {
  const form = useForm<SetVolumeFromData>({
    resolver: zodResolver(SetVolumeFormSchema),
    defaultValues: { volume: item.volume.toString() },
  })

  return (
    <Form {...form}>
      <form id="SetVolumeForm" onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <FormField
          control={form.control}
          name="volume"
          disabled={isPending}
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Эзлэхүүн</FormLabel>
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

export default SetVolumeForm
