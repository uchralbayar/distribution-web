import { useGetCompanyById } from "../../hooks/useGetCompanyById"
import { CompanyFormData, schema } from "./schema"
import CompanyFormSkeleton from "./skeleton"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { zodResolver } from "@hookform/resolvers/zod"
import { useEffect } from "react"
import { useForm } from "react-hook-form"

type Props = {
  id?: string
  defaultValues?: CompanyFormData
  isPending: boolean
  onSubmit?: (data: CompanyFormData) => void
}

function CompanyForm({ id = "CompanyForm", defaultValues, isPending, onSubmit }: Props) {
  const form = useForm<CompanyFormData>({
    resolver: zodResolver(schema),
    defaultValues: defaultValues,
  })

  useEffect(() => {
    if (defaultValues) form.reset(defaultValues)
  }, [defaultValues, form])

  return (
    <Form {...form}>
      <form
        id={id}
        className="grid flex-1 auto-rows-min gap-4 px-1"
        onSubmit={form.handleSubmit((data) => onSubmit?.(data))}
      >
        <FormField
          control={form.control}
          name="code"
          disabled={isPending}
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Код</FormLabel>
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
              <FormLabel>Нэр</FormLabel>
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

function EditCompanyForm({ companyId, ...props }: Props & { companyId: string }) {
  const { isLoading, error, data } = useGetCompanyById(companyId)
  if (isLoading) return <CompanyFormSkeleton />
  if (error) return <div>Error: {error.message}</div>
  return <CompanyForm defaultValues={data} {...props} />
}

export { CompanyForm, EditCompanyForm }
