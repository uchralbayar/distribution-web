import { __Entities__Api } from "../../data/api"
import { Lookup__Entity__Response } from "../../data/contracts/Lookup__Entity__Response"
import { LookupAdapter } from "@/components/lookup"

export const __Entity__Adapter: LookupAdapter<Lookup__Entity__Response> = {
  key: "__entity_plural__",
  title: "__Entity__",
  contentWidth: 450,
  getPage: (args) => __Entities__Api.getLookup(args),
  getByIds: (ids, extra) => __Entities__Api.getLookupByIds({ ids, extra }),
  renderOption(opt) {
    return (
      <div className="grid grid-cols-[50px,1fr] items-center gap-6">
        <span className="truncate" title={opt.code}>
          {opt.code}
        </span>
        <span className="truncate" title={opt.name}>
          {opt.name}
        </span>
      </div>
    )
  },
}

