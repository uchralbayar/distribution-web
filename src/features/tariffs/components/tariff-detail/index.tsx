import useGetTariffById from "../../hooks/useGetTariffById"
import TariffHeaderInfo from "./tariff-header-info"
import React from "react"

interface IProps {
  id: string
}

const TariffDetail: React.FC<IProps> = ({ id }) => {
  const { isLoading, error, data, refetch } = useGetTariffById(id)
  console.log(data)

  if (isLoading) {
    return <div>Loading...</div>
  }

  if (error) {
    return <div>Error message: {error.message}</div>
  }

  return <TariffHeaderInfo data={data!} />
}

export default TariffDetail
