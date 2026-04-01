import { useGetDistributePackages } from "../../../hooks/packages/useGetPackages"
import { DistributePackagesFilterParams } from "../allocate-package-list/filters/distribute-packages-filter-schema"
import { PackageColumns } from "./package-columns"
import { DataListPro } from "@/components/data-list-pro"

interface IProps {
  distributeId: string
  params: DistributePackagesFilterParams
  filter: React.ReactElement
  setSelectedIds: (ids: string[]) => void
  onAddedOrRemoved: () => void
}

export const AllocatePackageList: React.FC<IProps> = ({
  distributeId,
  params,
  filter,
  setSelectedIds,
  onAddedOrRemoved,
}) => {
  const { isLoading, error, data, refetch } = useGetDistributePackages(distributeId, params)
  const columns = PackageColumns({
    distributeId,
    onAddedOrRemoved: () => {
      onAddedOrRemoved()
      refetch()
    },
  })

  return (
    <DataListPro
      data={data}
      columns={columns}
      isLoading={isLoading}
      errorText={error?.message}
      facetedFilters={[filter]}
      selectedItem={(ids: string[]) => setSelectedIds(ids)}
      defaultColumnVisibility={{
        "Захиалгын дугаар": false,
        "Бараа гаргалтын дугаар": false,
        "Товч мэдээлэл": false,
        "Ачилтын дугаар": false,
        "Хүргэлтийн дугаар": false,
        "Аймаг, нийслэл": false,
        "Сум, дүүрэг": false,
        "Нийт жин (кг)": true,
        "Нийт эзлэхүүн (м3)": true,
        "Барааны тоо": false,
        "Нийт тоо хэмжээ": false,
        "Нийт буцаасан тоо хэмжээ": false,
      }}
    />
  )
}
