import { LookupSelect } from "./lookup"
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import AddressSelect from "@/features/addresses2/components/address-select"
import RegionSelect from "@/features/regions/components/RegionSelect"
import { RegionAdapter } from "@/modules/masterdata/regions/lookup/RegionAdapter"
import React from "react"
import { useFormContext } from "react-hook-form"

const LocationBaseFields: React.FC<{ isPending: boolean }> = ({ isPending }) => {
  const { control } = useFormContext()
  return (
    <>
      <FormField
        control={control}
        name="address"
        disabled={isPending}
        render={({ field }) => (
          <FormItem className="flex flex-col">
            <FormLabel>Хаяг</FormLabel>
            <FormControl>
              <AddressSelect defaultValue={field.value} onValueChange={field.onChange} />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
      <FormField
        control={control}
        name="regionId"
        disabled={isPending}
        render={({ field }) => (
          <FormItem className="flex flex-col">
            <FormLabel>Бүсчлэл</FormLabel>
            <FormControl>
              <LookupSelect adapter={RegionAdapter} {...field} />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
      <FormField
        control={control}
        name="latitude"
        disabled={isPending}
        render={({ field }) => (
          <FormItem className="flex flex-col">
            <FormLabel>Өргөрөг</FormLabel>
            <FormControl>
              <Input {...field} value={field.value ?? ""} />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
      <FormField
        control={control}
        name="longitude"
        disabled={isPending}
        render={({ field }) => (
          <FormItem className="flex flex-col">
            <FormLabel>Уртраг</FormLabel>
            <FormControl>
              <Input {...field} value={field.value ?? ""} />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
    </>
  )
}
export default LocationBaseFields
