import { DifferenceStatusAdapter } from "../../constants/DifferenceStatusAdapter"
import { SendStatusAdapter } from "../../constants/SendStatusAdapter"
import { MovementFilterParams } from "./movement-filter-schema"
import { DatePickerWithRange } from "@/components/date-picker-with-range"
import { LookupFacet } from "@/components/lookup"
import { Search } from "@/components/search"
import { DivisionAdapter } from "@/modules/masterdata/divisions/ui/lookup/DivisionAdapter"
import { StorageAdapter } from "@/modules/masterdata/storages/lookup/StorageAdapter"
import { useEffect, useState } from "react"
import { useDebouncedCallback } from "use-debounce"

type Props = {
  filterParams: MovementFilterParams
  onChange: (filterParams: MovementFilterParams) => void
}

export const MovementFilterForm: React.FC<Props> = ({ filterParams, onChange }) => {
  const [params, setParams] = useState<MovementFilterParams>(filterParams)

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
        placeholder="Дугаараар хайна уу..."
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
        title="Зарлагын байршил"
        adapter={StorageAdapter}
        value={params.outcome_storage_ids}
        onChange={(value) => handleChange("outcome_storage_ids", value)}
        multiple
      />
      <LookupFacet
        title="Орлогын байршил"
        adapter={StorageAdapter}
        value={params.income_storage_ids}
        onChange={(value) => handleChange("income_storage_ids", value)}
        multiple
      />
      <LookupFacet
        title="Бэлтгэн нийлүүлэгч"
        adapter={DivisionAdapter}
        value={params.vendor_ids}
        onChange={(value) => handleChange("vendor_ids", value)}
        multiple
      />
      <LookupFacet
        title="Зарлага илгээх"
        adapter={SendStatusAdapter}
        value={params.outcome_send_statuses}
        onChange={(value) => handleChange("outcome_send_statuses", value)}
        multiple
      />
      <LookupFacet
        title="Зарлага илгээх (SAP)"
        adapter={SendStatusAdapter}
        value={params.outcome_send_to_sap_statuses}
        onChange={(value) => handleChange("outcome_send_to_sap_statuses", value)}
        multiple
      />
      <LookupFacet
        title="Орлого илгээх"
        adapter={SendStatusAdapter}
        value={params.income_send_statuses}
        onChange={(value) => handleChange("income_send_statuses", value)}
        multiple
      />
      <LookupFacet
        title="Орлого илгээх (SAP)"
        adapter={SendStatusAdapter}
        value={params.income_send_to_sap_statuses}
        onChange={(value) => handleChange("income_send_to_sap_statuses", value)}
        multiple
      />
      <LookupFacet
        title="Зөрүү төлөв"
        adapter={DifferenceStatusAdapter}
        value={params.difference_statuses}
        onChange={(value) => handleChange("difference_statuses", value)}
        multiple
      />
      <LookupFacet
        title="Зарлагын залруулга илгээх"
        adapter={SendStatusAdapter}
        value={params.adjust_outcome_send_statuses}
        onChange={(value) => handleChange("adjust_outcome_send_statuses", value)}
        multiple
      />
      <LookupFacet
        title="Зарлагын залруулга илгээх (SAP)"
        adapter={SendStatusAdapter}
        value={params.adjust_outcome_send_to_sap_statuses}
        onChange={(value) => handleChange("adjust_outcome_send_to_sap_statuses", value)}
        multiple
      />
      <LookupFacet
        title="Орлогын залруулга илгээх"
        adapter={SendStatusAdapter}
        value={params.adjust_income_send_statuses}
        onChange={(value) => handleChange("adjust_income_send_statuses", value)}
        multiple
      />
      <LookupFacet
        title="Орлогын залруулга илгээх (SAP)"
        adapter={SendStatusAdapter}
        value={params.adjust_income_send_to_sap_statuses}
        onChange={(value) => handleChange("adjust_income_send_to_sap_statuses", value)}
        multiple
      />
    </div>
  )
}
