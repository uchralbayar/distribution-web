import { useGetParameters } from "../report-parameter-form/useGetParameters"
import { ParameterFormField } from "./parameter-form-field"
import { ViewParameterType } from "./view-parameter-type"
import { Button } from "@/components/ui/button"
import { Form } from "@/components/ui/form"
import { ViewError } from "@/shared/view-error"
import { ViewLoading } from "@/shared/view-loading"
import { Loader2, Search, ZoomIn } from "lucide-react"
import { useForm } from "react-hook-form"

interface IProps {
  viewParameters: ViewParameterType[]
  isPending: boolean
  onSubmit: (data: any) => void
  onDownloadExcel?: (data: any) => void
}

export const ParameterForm: React.FC<IProps> = ({
  viewParameters,
  isPending,
  onSubmit,
  onDownloadExcel,
}) => {
  const { isLoading, error, data: parameters } = useGetParameters()
  const form = useForm<any>()

  if (isLoading) return <ViewLoading />
  if (error) return <ViewError error={error} />

  return (
    <Form {...form}>
      <form className="space-y-8" onSubmit={form.handleSubmit(onSubmit)}>
        {parameters
          ?.filter((p) => viewParameters.some((rp) => rp.parameterId === p.id))
          .map((parameter, index) => {
            return (
              <ParameterFormField
                key={index}
                form={form}
                name={parameter.name}
                description={parameter.description}
                type={parameter.type.name}
                infoType={parameter.infoType?.name}
                statusType={parameter.statusType?.name}
                isLoading={isLoading}
              />
            )
          })}
        <div className="flex flex-col gap-2">
          <Button className="flex-1" type="submit" disabled={isPending}>
            <span>Шүүх</span>
          </Button>

          {onDownloadExcel && (
            <Button
              type="button"
              variant="outline"
              disabled={isPending}
              onClick={form.handleSubmit(onDownloadExcel)}
            >
              Эксел файлаар татах
            </Button>
          )}
        </div>
      </form>
    </Form>
  )
}
