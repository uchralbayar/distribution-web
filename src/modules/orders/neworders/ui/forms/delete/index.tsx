import { DeleteOrderFormData, DeleteOrderFormSchema } from "./schema"
import { LookupSelect } from "@/components/lookup"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Textarea } from "@/components/ui/textarea"
import { DeleteReasonTypeAdapter } from "@/modules/orders/constants/DeleteReasonTypeAdapter"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"

type Props = {
  id?: string
  isPending?: boolean
  container?: HTMLElement | null
  onSubmit: (data: DeleteOrderFormData) => void
}

export function DeleteOrderForm({ id = "DeleteOrderForm", isPending, container, onSubmit }: Props) {
  const form = useForm<DeleteOrderFormData>({
    resolver: zodResolver(DeleteOrderFormSchema),
  })

  const reasonType = form.watch("reasonType")

  return (
    <Form {...form}>
      <form id={id} onSubmit={form.handleSubmit((data) => onSubmit(data))} className="space-y-8">
        <FormField
          control={form.control}
          name="reasonType"
          disabled={isPending}
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Шалтгааны төрөл</FormLabel>
              <FormControl>
                <LookupSelect adapter={DeleteReasonTypeAdapter} container={container} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        {reasonType === 9 && (
          <FormField
            control={form.control}
            name="reasonNote"
            render={({ field }) => (
              <FormItem className="flex flex-col">
                <FormLabel>Шалтгааны тайлбар</FormLabel>
                <FormControl>
                  <Textarea {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        )}
      </form>
    </Form>
  )
}
