import { CalculationFormData, CalculationFormSchema } from "./calculation-form-schema"
import DatePicker from "@/components/date-picker"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"

interface CalculationFormProps {
  data?: CalculationFormData
  isPending: boolean
  onSubmit: (data: CalculationFormData) => void
}

const CalculationForm: React.FC<CalculationFormProps> = ({ data, isPending, onSubmit }) => {
  const isEditMode = !!data
  const form = useForm<CalculationFormData>({
    resolver: zodResolver(CalculationFormSchema),
    defaultValues: isEditMode
      ? data
      : {
          date: new Date(),
        },
  })

  return (
    <Form {...form}>
      <form
        id="CalculationForm"
        onSubmit={form.handleSubmit((data) => onSubmit(data))}
        className="space-y-8"
      >
        <FormField
          control={form.control}
          name="date"
          disabled={isPending}
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Огноо</FormLabel>
              <FormControl>
                <DatePicker {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Тооцооны утга</FormLabel>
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

export default CalculationForm
