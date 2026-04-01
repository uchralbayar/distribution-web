import { StorageDistanceFormData, StorageDistanceFormSchema } from "./storage-distance-form-schema"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import StorageSelector from "@/features/infos/storages/storage-select/storage-selector"
import { zodResolver } from "@hookform/resolvers/zod"
import React from "react"
import { useForm } from "react-hook-form"

interface IProps {
  data?: StorageDistanceFormData
  isPending: boolean
  onSubmit: (request: StorageDistanceFormData) => void
}

const StorageDistanceForm: React.FC<IProps> = ({ data, isPending, onSubmit }) => {
  const isEditMode = !!data
  const form = useForm<StorageDistanceFormData>({
    resolver: zodResolver(StorageDistanceFormSchema),
    defaultValues: isEditMode ? data : {},
  })

  return (
    <Form {...form}>
      <form
        id="StorageDistanceForm"
        onSubmit={form.handleSubmit((data) => onSubmit(data))}
        className="space-y-8"
      >
        <FormField
          control={form.control}
          name="fromStorageId"
          disabled={isPending}
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Шилжүүлэх байршил</FormLabel>
              <FormControl>
                <StorageSelector {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="toStorageId"
          disabled={isPending}
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Хүлээн авах байршил</FormLabel>
              <FormControl>
                <StorageSelector {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="distance"
          disabled={isPending}
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Зай</FormLabel>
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

export default StorageDistanceForm
