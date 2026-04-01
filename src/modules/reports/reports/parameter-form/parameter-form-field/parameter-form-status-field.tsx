import { ParameterFormStatusFieldControl } from "./parameter-form-status-field-control"
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { UseFormReturn } from "react-hook-form"

interface IProps {
  form: UseFormReturn<any>
  name: string
  description: string
  statusType: string
  isLoading: boolean
}

export const ParameterFormStatusField: React.FC<IProps> = ({
  form,
  name,
  description,
  statusType,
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
            <ParameterFormStatusFieldControl title={description} statusType={statusType} field={field} />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  )
}
