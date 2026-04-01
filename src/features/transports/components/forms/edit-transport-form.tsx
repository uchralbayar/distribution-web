import { useGetTransportById } from "../../hooks/useTransportById"
import TransportForm, { ITransportFormProps } from "./transport-form"

interface IProps extends ITransportFormProps {
  transportId: string
}

export const EditTransportForm: React.FC<IProps> = ({ transportId, ...props }) => {
  const { data, isLoading, error } = useGetTransportById(transportId)

  if (isLoading) {
    return <div>Loading...</div>
  }

  if (error) {
    return <div>{error.message}</div>
  }

  return <TransportForm {...props} defaultValues={data} autoFocus />
}
