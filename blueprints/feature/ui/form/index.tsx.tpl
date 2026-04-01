import { __Entity__FormData, __Entity__FormSchema } from "./schema"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { zodResolver } from "@hookform/resolvers/zod"
import { useEffect } from "react"
import { useForm } from "react-hook-form"

type Props = {
  id?: string
  defaultValues?: __Entity__FormData
  isPending?: boolean
  container?: HTMLElement | null
  onSubmit?: (data: __Entity__FormData) => void
}

export function __Entity__Form({ id = "__Entity__Form", defaultValues, isPending, container, onSubmit }: Props) {
  const form = useForm<__Entity__FormData>({ resolver: zodResolver(__Entity__FormSchema), defaultValues })

  useEffect(() => {
    if (defaultValues) form.reset(defaultValues)
  }, [defaultValues, form])

  return (
    <Form {...form}>
      <form id={id} className="grid flex-1 auto-rows-min gap-4 px-1" onSubmit={form.handleSubmit((d) => onSubmit?.(d))}>
        <FormField
          control={form.control}
          name="code"
          disabled={isPending}
          render={({ field }) => (
            <FormItem>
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
            <FormItem>
              <FormLabel>Нэр*</FormLabel>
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

