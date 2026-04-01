import { useGetStorageById } from "../../hooks/useGetStorageById"
import { StorageFormData, schema } from "./schema"
import StorageFormSkeleton from "./skeleton"
import { LookupSelect } from "@/components/lookup"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import { DivisionAdapter } from "@/modules/masterdata/divisions/ui/lookup/DivisionAdapter"
import { zodResolver } from "@hookform/resolvers/zod"
import { useEffect } from "react"
import { useForm } from "react-hook-form"

type Props = {
  id?: string
  defaultValues?: StorageFormData
  isPending: boolean
  container?: HTMLElement | null
  onSubmit: (data: StorageFormData) => void
}

function StorageForm({ id, defaultValues, isPending, container, onSubmit }: Props) {
  const form = useForm<StorageFormData>({
    resolver: zodResolver(schema),
    defaultValues: defaultValues,
  })

  useEffect(() => {
    if (defaultValues) form.reset(defaultValues)
  }, [defaultValues, form])

  return (
    <Form {...form}>
      <form id={id} className="space-y-8" onSubmit={form.handleSubmit((data) => onSubmit?.(data))}>
        <FormField
          control={form.control}
          name="code"
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Код*</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="name"
          disabled={isPending}
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Нэр*</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="divisionId"
          disabled={isPending}
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Салбар*</FormLabel>
              <FormControl>
                <LookupSelect adapter={DivisionAdapter} container={container} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="cannotBeUsedAsMovementSource"
          disabled={isPending}
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Хөдөлгөөний захиалга бэлтгэхгүй</FormLabel>
              <FormControl>
                <Switch checked={field.value} onCheckedChange={field.onChange} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="isActive"
          disabled={isPending}
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Идэвхитэй эсэх</FormLabel>
              <FormControl>
                <Switch checked={field.value} onCheckedChange={field.onChange} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </form>
    </Form>
  )
}

function EditStorageForm({ storageId, ...props }: Props & { storageId: string }) {
  const { isLoading, error, data } = useGetStorageById(storageId)
  if (isLoading) return <StorageFormSkeleton />
  if (error) return <div>Error: {error.message}</div>
  return <StorageForm defaultValues={data} {...props} />
}

export { StorageForm, EditStorageForm }
