import { PackageFilterParams } from "../package-filter/package-filter-schema"
import PackageColumns from "./package-columns"
import { useGetPackages } from "./useGetPackages"
import { DataListPro } from "@/components/data-list-pro"
import React from "react"

interface IProps {
  params: PackageFilterParams
  filter: React.ReactElement
}

const PackageList: React.FC<IProps> = ({ params, filter }) => {
  const { isLoading, error, data } = useGetPackages(params)
  const columns = PackageColumns()

  return (
    <DataListPro
      data={data}
      columns={columns}
      isLoading={isLoading}
      errorText={error?.message}
      facetedFilters={[filter]}
      defaultColumnVisibility={{
        "Барааны тоо": false,
        "Нийт тоо хэмжээ": false,
        "Нийт хүлээн авсан тоо хэмжээ": false,
        "Нийт буцаасан тоо хэмжээ": false,
        "Нийт жин (кг)": false,
        "Нийт эзлэхүүн (м3)": false,
        "Үүсгэсэн хэрэглэгч": false,
        "Үүсгэсэн огноо": false,
        "Зассан хэрэглэгч": false,
        "Зассан огноо": false,
      }}
      viewOption={true}
    />
  )
}

export default PackageList
