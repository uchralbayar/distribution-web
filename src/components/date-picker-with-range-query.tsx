import { DatePickerWithRange, DatePickerWithRangeProps } from "./date-picker-with-range"
import { DateRange } from "react-day-picker"
import { useDebouncedCallback } from "use-debounce"

type Props = {
  defaultValue?: DateRange
  onDebounced?: (value?: DateRange) => void
} & DatePickerWithRangeProps

export const DatePickerWithRangeQuery: React.FC<Props> = ({ defaultValue, onDebounced, ...props }) => {
  const handleDateRange = useDebouncedCallback((dateRange: DateRange | undefined) => {
    if (!onDebounced) return
    onDebounced(dateRange)
  }, 500)

  return (
    <div>
      <DatePickerWithRange onChange={handleDateRange} defaultValue={defaultValue} />
    </div>
  )
}
