import { TariffFormData, TariffFormSchema } from "./tariff-form-schema"
import DatePicker from "@/components/date-picker"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import PrioritySelect from "@/features/constants/components/PrioritySelect"
import SaleTypeSelect from "@/features/constants/components/SaleTypeSelect"
import TariffTypeSelect from "@/features/constants/components/TariffTypeSelect"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"

interface IProps {
  data?: TariffFormData
  isPending: boolean
  onSubmit: (data: TariffFormData) => void
}

const TariffForm: React.FC<IProps> = ({ data, isPending, onSubmit }) => {
  const isEditMode = !!data
  const form = useForm<TariffFormData>({
    resolver: zodResolver(TariffFormSchema),
    defaultValues: isEditMode
      ? data
      : {
          beginDate: new Date(),
        },
  })

  return (
    <Form {...form}>
      <form id="TariffForm" onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <FormField
          control={form.control}
          name="type"
          disabled={isPending}
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Тарифын төрөл</FormLabel>
              <FormControl>
                <TariffTypeSelect {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="saleType"
          disabled={isPending}
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Бараа гаргалтын төрөл</FormLabel>
              <FormControl>
                <SaleTypeSelect {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="priority"
          disabled={isPending}
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Чухалын зэрэг</FormLabel>
              <FormControl>
                <PrioritySelect {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="beginDate"
          disabled={isPending}
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Эхлэх огноо</FormLabel>
              <FormControl>
                <DatePicker {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="price"
          disabled={isPending}
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Тариф</FormLabel>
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

export default TariffForm
