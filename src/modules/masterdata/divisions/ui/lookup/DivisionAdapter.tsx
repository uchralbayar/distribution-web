import { DivisionsApi } from "../../data/api"
import { LookupDivisionResponse } from "../../data/contracts/LookupDivisionResponse"
import { LookupAdapter } from "@/components/lookup"

export const DivisionAdapter: LookupAdapter<LookupDivisionResponse> = {
  key: "divisions",
  title: "Салбар",
  contentWidth: 450,
  getPage: (args) => DivisionsApi.getLookup(args),
  getByIds: (ids, extra) => DivisionsApi.getLookupByIds({ ids, extra }),
  renderOption(opt) {
    return (
      <div className="grid grid-cols-[50px,1fr,150px] items-center gap-6">
        <span className="truncate" title={opt.code}>
          {opt.code}
        </span>
        <span className="truncate" title={opt.name}>
          {opt.name}
        </span>
        <span className="truncate" title={`${opt.companyCode} - ${opt.companyName}`}>
          {`${opt.companyCode} - ${opt.companyName}`}
        </span>
      </div>
    )
  },
}
