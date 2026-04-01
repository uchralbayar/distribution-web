import { isDate } from "date-fns"

export const getDateRange = (from: any, to: any) => {
  const now = new Date()
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDay())

  var beginDate = today
  var endDate = today

  if (isDate(from)) {
    beginDate = new Date(from)
  }

  if (isDate(to)) {
    endDate = new Date(to)
  }

  if (beginDate > endDate) {
    beginDate = endDate
  }

  return { from: beginDate, to: endDate }
}
