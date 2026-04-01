import { UsersApi } from "../../data/api"
import { LookupUserResponse } from "../../data/contracts/LookupUserResponse"
import { LookupAdapter } from "@/components/lookup"

export const UserAdapter: LookupAdapter<LookupUserResponse> = {
  key: "users",
  title: "Хэрэглэгч",
  contentWidth: 450,
  getPage: (args) => UsersApi.getLookup(args),
  getByIds: (ids, extra) => UsersApi.getLookupByIds({ ids, extra }),
  renderOption(opt) {
    return (
      <div className="flex items-center gap-4">
        <span className="w-40 shrink-0 truncate" title={opt.email}>
          {opt.email}
        </span>
        <span className="truncate" title={`${opt.code} - ${opt.firstName} ${opt.lastName}`}>
          {`${opt.code} - ${opt.firstName} ${opt.lastName}`}
        </span>
      </div>
    )
  },
}
