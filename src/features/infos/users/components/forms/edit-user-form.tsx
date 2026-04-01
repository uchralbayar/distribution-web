import { useGetUserById } from "../../hooks/useGetUserById"
import UserForm, { IUserFormProps } from "./user-form"

interface IProps extends IUserFormProps {
  userId: string
}

export const EditUserForm: React.FC<IProps> = ({ userId, ...props }) => {
  const { data, isLoading, error } = useGetUserById(userId)

  if (isLoading) {
    return <div>Loading...</div>
  }

  if (error) {
    return <div>{error.message}</div>
  }

  return <UserForm {...props} defaultValues={data} autoFocus />
}
