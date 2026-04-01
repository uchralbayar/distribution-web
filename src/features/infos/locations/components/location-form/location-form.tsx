import { LocationFormData, LocationFormSchema } from "./location-form-schema"
import LocationBaseFields from "@/components/location-base-field"
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import LocationTypeSelect from "@/features/constants/components/LocationTypeSelect"
import CustomerSelector from "@/features/customers/customer-select/customer-selector"
import { PointSelector } from "@/features/infos/points/components/point-selector"
import { zodResolver } from "@hookform/resolvers/zod"
import { useEffect, useState } from "react"
import { FormProvider, useForm } from "react-hook-form"

export interface ILocationFormProps {
  id: string
  defaultValues?: LocationFormData
  isPending: boolean
  onSubmit: (data: LocationFormData) => void
}

export const LocationForm: React.FC<ILocationFormProps> = ({ id, defaultValues, isPending, onSubmit }) => {
  const form = useForm<LocationFormData>({
    resolver: zodResolver(LocationFormSchema),
    defaultValues: defaultValues,
  })
  const [selectedType, setSelectedType] = useState("")

  useEffect(() => {
    if (selectedType == "0") {
      form.resetField("pointId")
    } else {
      form.resetField("customerId")
    }
  }, [selectedType, form])

  return (
    <FormProvider {...form}>
      <form id={id} onSubmit={form.handleSubmit((data) => onSubmit(data))} className="space-y-8">
        <FormField
          control={form.control}
          name="objectType"
          disabled={isPending || (defaultValues?.objectType ?? 3) < 2 ? true : false}
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Төрөл</FormLabel>
              <FormControl>
                <LocationTypeSelect
                  {...field}
                  onValueChange={(value) => {
                    field.onChange(value)
                    setSelectedType(value)
                  }}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        {(selectedType === "0" || defaultValues?.objectType === 0) && (
          <FormField
            control={form.control}
            name="customerId"
            disabled={isPending || (defaultValues?.objectType ?? 3) < 2}
            render={({ field }) => (
              <FormItem className="flex flex-col">
                <FormLabel>Харилцагч</FormLabel>
                <FormControl>
                  <CustomerSelector {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        )}
        {(selectedType === "1" || defaultValues?.objectType === 1) && (
          <FormField
            control={form.control}
            name="pointId"
            disabled={isPending || (defaultValues?.objectType ?? 3) < 2 ? true : false}
            render={({ field }) => (
              <FormItem className="flex flex-col">
                <FormLabel>Харилцагчийн байршил</FormLabel>
                <FormControl>
                  <PointSelector {...field} customerId="" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        )}
        <LocationBaseFields isPending={isPending} />
      </form>
    </FormProvider>
  )
}
