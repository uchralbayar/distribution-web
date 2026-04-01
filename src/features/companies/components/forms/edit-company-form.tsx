import useCompanyById from "../../hooks/useCompanyById"
import CompanyForm, { ICompanyFormProps } from "./company-form"

interface IProps extends ICompanyFormProps {
  companyId: string
}

export const EditCompanyForm: React.FC<IProps> = ({ companyId, ...props }) => {
  const { data, isLoading, error } = useCompanyById(companyId)

  if (isLoading) {
    return <div>Loading...</div>
  }

  if (error) {
    return <div>{error.message}</div>
  }

  return <CompanyForm {...props} defaultValues={data} autoFocus />
}
