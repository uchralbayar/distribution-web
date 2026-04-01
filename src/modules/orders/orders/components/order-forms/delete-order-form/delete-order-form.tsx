import { DeleteOrderFormData, DeleteOrderFormSchema } from "./delete-order-form-schema"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import ConstantSelect from "@/features/constants/components/ConstantSelect"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"

interface IProps {
  id: string
  isPending?: boolean
  onSubmit: (data: DeleteOrderFormData) => void
}

export const DeleteOrderForm: React.FC<IProps> = ({ id, isPending, onSubmit }) => {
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
                <ConstantSelect {...field} type="delete-reason-types" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        {reasonType == "9" && (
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
