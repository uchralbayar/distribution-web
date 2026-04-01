import { DeliveryResponse } from "../delivery-schema"
import { SetDistanceFormSchema, SetDistanceFromData } from "./set-distance-form-schema"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { zodResolver } from "@hookform/resolvers/zod"
import React from "react"
import { useForm } from "react-hook-form"

interface IProps {
  isPending: boolean
  item: DeliveryResponse
  onSubmit: (request: SetDistanceFromData) => void
}

const SetDistanceForm: React.FC<IProps> = ({ isPending, item, onSubmit }) => {
  const form = useForm<SetDistanceFromData>({
    resolver: zodResolver(SetDistanceFormSchema),
    defaultValues: { distance: item.distance.toString() },
  })

  return (
    <Form {...form}>
      <form id="SetDistanceForm" onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <FormField
          control={form.control}
          name="distance"
          disabled={isPending}
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Явсан км</FormLabel>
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

export default SetDistanceForm
