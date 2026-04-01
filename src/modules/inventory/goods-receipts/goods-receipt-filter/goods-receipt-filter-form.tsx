import { GoodsReceiptStatusAdapter } from "../../constants/GoodsReceiptStatusAdapter"
import { GoodsReceiptFilterParams } from "./goods-receipt-filter-schama"
import { DatePickerWithRange } from "@/components/date-picker-with-range"
import { LookupFacet } from "@/components/lookup"
import { Search } from "@/components/search"
import { BrandAdapter } from "@/modules/masterdata/brands/lookup/BrandAdapter"
import { DivisionAdapter } from "@/modules/masterdata/divisions/ui/lookup/DivisionAdapter"
import { StorageAdapter } from "@/modules/masterdata/storages/lookup/StorageAdapter"
import { MovementTypeAdapter } from "@/modules/orders/constants/MovementTypeAdapter"
import { OrderTypeAdapter } from "@/modules/orders/constants/OrderTypeAdapter"
import { useEffect, useState } from "react"
import { useDebouncedCallback } from "use-debounce"

type Props = {
  filterParams: GoodsReceiptFilterParams
  onChange: (filterParams: GoodsReceiptFilterParams) => void
}

export const GoodsReceiptFilterForm: React.FC<Props> = ({ filterParams, onChange }) => {
  const [params, setParams] = useState<GoodsReceiptFilterParams>(filterParams)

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
        placeholder="Хүлээн авалтын болон хүргэлтийн дугаараар хайна уу..."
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
        adapter={BrandAdapter}
        value={params.brand_ids}
        onChange={(value) => handleChange("brand_ids", value)}
        multiple
      />
      <LookupFacet
        title="Хүлээн авах байршил"
        adapter={StorageAdapter}
        value={params.storage_ids}
        onChange={(value) => handleChange("storage_ids", value)}
        multiple
      />
      <LookupFacet
        title="Бэлтгэсэн байршил"
        adapter={StorageAdapter}
        value={params.from_storage_ids}
        onChange={(value) => handleChange("from_storage_ids", value)}
        multiple
      />
      <LookupFacet
        adapter={DivisionAdapter}
        title="Бэлтгэн нийлүүлэгч"
        value={params.vendor_ids}
        onChange={(value) => handleChange("vendor_ids", value)}
        multiple
      />
      <LookupFacet
        adapter={GoodsReceiptStatusAdapter}
        value={params.statuses}
        onChange={(value) => handleChange("statuses", value)}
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
        adapter={MovementTypeAdapter}
        value={params.movement_types}
        onChange={(value) => handleChange("movement_types", value)}
        multiple
      />
    </div>
  )
}
