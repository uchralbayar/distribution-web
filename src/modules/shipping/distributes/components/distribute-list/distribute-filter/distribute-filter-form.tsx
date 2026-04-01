import { DistributeStatusAdapter } from "../../../../constants/DistributeStatusAdapter"
import { DistributeFilterParams } from "./distribute-filter-schema"
import { DatePickerWithRange } from "@/components/date-picker-with-range"
import { LookupFacet } from "@/components/lookup"
import { Search } from "@/components/search"
import { TransportAdapter } from "@/features/transports/lookup/TransportAdapter"
import { DistributorAdapter } from "@/modules/masterdata/employees/lookup/DistributorAdapter"
import { DriverAdapter } from "@/modules/masterdata/employees/lookup/DriverAdapter"
import { useEffect, useState } from "react"
import { useDebouncedCallback } from "use-debounce"

type Props = {
  filterParams: DistributeFilterParams
  onChange: (filterParams: DistributeFilterParams) => void
}

export const DistributeFilterForm: React.FC<Props> = ({ filterParams, onChange }) => {
  const [params, setParams] = useState<DistributeFilterParams>(filterParams)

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
        placeholder="Түгээлт, захиалгын дугаараар хайна уу..."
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
        adapter={TransportAdapter}
        value={params.transport_ids}
        onChange={(value) => handleChange("transport_ids", value)}
        multiple
      />
      <LookupFacet
        adapter={DriverAdapter}
        value={params.driver_ids}
        onChange={(value) => handleChange("driver_ids", value)}
        multiple
      />
      <LookupFacet
        adapter={DistributorAdapter}
        value={params.distributor_ids}
        onChange={(value) => handleChange("distributor_ids", value)}
        multiple
      />
      <LookupFacet
        adapter={DistributeStatusAdapter}
        value={params.statuses}
        onChange={(value) => handleChange("statuses", value)}
        multiple
      />
    </div>
  )
}
