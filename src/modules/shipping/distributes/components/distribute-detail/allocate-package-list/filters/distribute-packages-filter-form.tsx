import { DistributePackagesFilterParams } from "./distribute-packages-filter-schema"
import { CheckboxWithLabel } from "@/components/checkbox-with-label"
import { DatePickerWithRange } from "@/components/date-picker-with-range"
import { LookupFacet } from "@/components/lookup"
import { Search } from "@/components/search"
import { AimagAdapter } from "@/modules/masterdata/address/lookup/AimagAdapter"
import { BagAdapter } from "@/modules/masterdata/address/lookup/BagAdapter"
import { SoumAdapter } from "@/modules/masterdata/address/lookup/SoumAdapter"
import { CustomerAdapter } from "@/modules/masterdata/customers/lookup/CustomerAdapter"
import { RegionAdapter } from "@/modules/masterdata/regions/lookup/RegionAdapter"
import { StorageAdapter } from "@/modules/masterdata/storages/lookup/StorageAdapter"
import { OrderTypeAdapter } from "@/modules/orders/constants/OrderTypeAdapter"
import { PackageStatusAdapter } from "@/modules/packing/constants/PackageStatusAdapter"
import { useEffect, useState } from "react"
import { useDebouncedCallback } from "use-debounce"

type Props = {
  filterParams: DistributePackagesFilterParams
  onChange: (filterParams: DistributePackagesFilterParams) => void
}

export const DistributePackagesFilterForm: React.FC<Props> = ({ filterParams, onChange }) => {
  const [params, setParams] = useState<DistributePackagesFilterParams>(filterParams)

  useEffect(() => {
    debounced(params)
  }, [params])

  const debounced = useDebouncedCallback((value) => {
    onChange(value)
  }, 500)

  const handleChange = (name: string, value: any, name2?: string, value2?: any) => {
    if (name2) {
      setParams({
        ...params,
        [name]: value,
        [name2]: value2,
      })

      return
    }

    setParams({
      ...params,
      [name]: value,
    })
  }

  return (
    <div className="flex flex-wrap items-center gap-4">
      <Search
        placeholder="Бараа гаргалт болон захиалгын дугаараар хайна уу..."
        onChange={(value) => handleChange("searchTerm", value)}
        defaultValue={params.searchTerm}
        className="w-[350px] xl:w-[350px]"
      />
      <DatePickerWithRange
        onChange={(value) => {
          handleChange("beginDate", value?.from, "endDate", value?.to)
        }}
        defaultValue={{ from: params.beginDate, to: params.endDate }}
      />
      <LookupFacet
        title="Бэлтгэх байршил"
        adapter={StorageAdapter}
        value={params.from_storage_ids}
        onChange={(value) => handleChange("from_storage_ids", value)}
        multiple
      />
      <LookupFacet
        adapter={CustomerAdapter}
        value={params.customer_ids}
        onChange={(value) => handleChange("customer_ids", value)}
        multiple
      />
      <LookupFacet
        adapter={RegionAdapter}
        value={params.region_ids}
        onChange={(value) => handleChange("region_ids", value)}
        multiple
      />
      <LookupFacet
        adapter={AimagAdapter}
        value={params.aimag_ids}
        onChange={(value) => handleChange("aimag_ids", value)}
        multiple
      />
      <LookupFacet
        adapter={SoumAdapter}
        value={params.soum_ids}
        onChange={(value) => handleChange("soum_ids", value)}
        extra={{ aimag_ids: params.aimag_ids }}
        multiple
      />
      <LookupFacet
        adapter={BagAdapter}
        value={params.bag_ids}
        onChange={(value) => handleChange("bag_ids", value)}
        extra={{ soum_ids: params.soum_ids }}
        multiple
      />
      <LookupFacet
        title="Захиалгын төрөл"
        adapter={OrderTypeAdapter}
        value={params.order_types}
        onChange={(value) => handleChange("order_types", value)}
        multiple
      />
      <LookupFacet
        title="Захиалгын үүсгэсэн байршил"
        adapter={StorageAdapter}
        value={params.order_created_by_storage_ids}
        onChange={(value) => handleChange("order_created_by_storage_ids", value)}
        multiple
      />
      <CheckboxWithLabel
        title="Шөнийн хүргэлт эсэх"
        checked={params.is_night_delivery}
        onCheckedChange={(value) => handleChange("is_night_delivery", value)}
      />
      <LookupFacet
        adapter={PackageStatusAdapter}
        value={params.statuses}
        onChange={(value) => handleChange("statuses", value)}
        multiple
      />
    </div>
  )
}
