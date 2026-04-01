import { EmployeeSelectorFilter } from "../components/employee-selector/employee-selector-filter"
import { getEmployeesForSelectorAsync } from "../employees-api"
import { addQueryParam, getQueryString } from "@/lib/filter-params"
import { useMutation } from "@tanstack/react-query"

export const useGetEmployeesForSelector = () => {
  const { data, isPending, error, mutateAsync } = useMutation({
    mutationKey: ["get-employees-for-selector"],
    mutationFn: async (filter: EmployeeSelectorFilter) => {
      var query = getQueryString(filter, "api")
      query = addQueryParam(query, "selected_value", filter.selectedValue)
      return await getEmployeesForSelectorAsync(query)
    },
    retry: false,
  })

  return { data, isLoading: isPending, error: error as any, mutateAsync }
}
