import { ParameterFormInfoFieldControl } from "./parameter-form-info-field-control"
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { UseFormReturn } from "react-hook-form"

interface IProps {
  form: UseFormReturn<any>
  name: string
  description: string
  infoType: string
  isLoading: boolean
}

export const ParameterFormInfoField: React.FC<IProps> = ({
  form,
  name,
  description,
  infoType,
  isLoading,
}) => {
  return (
    <FormField
      control={form.control}
      name={name}
      disabled={isLoading}
      render={({ field }) => (
        <FormItem>
          <FormControl>
            <ParameterFormInfoFieldControl title={description} infoType={infoType} field={field} />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  )
}
