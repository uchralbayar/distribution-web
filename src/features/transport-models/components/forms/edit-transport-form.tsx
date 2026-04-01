import useTransportModelById from "../../hooks/useTransportModelById"
import TransportModelForm from "./transport-form"
import { ITransportFormProps } from "./transport-form"

interface IProps extends ITransportFormProps {
  transportId: string
}

export const EditTransportModelForm: React.FC<IProps> = ({ transportId, ...props }) => {
  const { data, isLoading, error } = useTransportModelById(transportId)

  if (isLoading) {
    return <div>Loading...</div>
  }

  if (error) {
    return <div>{error.message}</div>
  }

  return <TransportModelForm {...props} defaultValues={data} autoFocus />
}
