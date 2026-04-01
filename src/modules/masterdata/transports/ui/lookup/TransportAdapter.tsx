import { TransportsApi } from "../../data/api"
import { LookupTransportResponse } from "../../data/contracts/LookupTransportResponse"
import { LookupAdapter } from "@/components/lookup"

export const TransportAdapter: LookupAdapter<LookupTransportResponse> = {
  key: "transports",
  title: "Тээврийн хэрэгсэл",
  contentWidth: 500,
  getPage: (args) => TransportsApi.getLookup(args),
  getByIds: (ids, extra) => TransportsApi.getLookupByIds({ ids, extra }),
  renderOption(opt) {
    return (
      <div className="grid grid-cols-[50px,1fr,200px] items-center gap-6">
        <span className="truncate" title={opt.number}>
          {opt.number}
        </span>
        <span className="truncate" title={`${opt.driverCode} - ${opt.driverName}`}>
          {`${opt.driverCode} - ${opt.driverName}`}
        </span>
        <span className="truncate" title={`${opt.divisionCode} - ${opt.divisionName}`}>
          {`${opt.divisionCode} - ${opt.divisionName}`}
        </span>
      </div>
    )
  },
}
