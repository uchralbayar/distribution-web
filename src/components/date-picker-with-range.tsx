import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { cn } from "@/lib/utils"
import {
  format,
  startOfWeek,
  endOfWeek,
  startOfMonth,
  endOfMonth,
  startOfQuarter,
  endOfQuarter,
  startOfYear,
  endOfYear,
  startOfDay,
} from "date-fns"
import { Calendar as CalendarIcon } from "lucide-react"
import * as React from "react"
import { DateRange } from "react-day-picker"

export type DatePickerWithRangeProps = {
  defaultValue?: DateRange
  className?: string
  onChange?: (value: DateRange | undefined) => void
}

export const DatePickerWithRange: React.FC<DatePickerWithRangeProps> = ({
  defaultValue,
  onChange,
  className,
}) => {
  const now = new Date()
  const today = { from: startOfDay(now) }
  const thisWeek = { from: startOfWeek(now), to: endOfWeek(now) }
  const thisMonth = { from: startOfMonth(now), to: endOfMonth(now) }
  const thisQuarter = { from: startOfQuarter(now), to: endOfQuarter(now) }
  const thisYear = { from: startOfYear(now), to: endOfYear(now) }

  const [date, setDate] = React.useState<DateRange | undefined>(defaultValue ? defaultValue : thisWeek)
  const [preset, setPreset] = React.useState<string | undefined>(defaultValue ? undefined : "week")

  // React.useEffect(() => {
  //   if (!defaultValue) return
  //   setPreset(getPresentFromDateRange(defaultValue))
  // }, [defaultValue])

  const handleChange = (value: DateRange | undefined) => {
    if (!onChange) return
    onChange(value)
  }

  const setDateByPreset = (value: string) => {
    if (value == "today") {
      setDate(today)
    } else if (value == "week") {
      setDate(thisWeek)
    } else if (value == "month") {
      setDate(thisMonth)
    } else if (value == "quarter") {
      setDate(thisQuarter)
    } else {
      setDate(thisYear)
    }
  }

  const setPresetByCalendar = (value: DateRange | undefined) => {
    if (!value) {
      setPreset(undefined)
      return
    }

    setPreset(getPresentFromDateRange(value))
  }

  const getPresentFromDateRange = (value: DateRange) => {
    if (compareDateRange(value, today)) {
      return "today"
    } else if (compareDateRange(value, thisWeek)) {
      return "week"
    } else if (compareDateRange(value, thisMonth)) {
      return "month"
    } else if (compareDateRange(value, thisQuarter)) {
      return "quarter"
    } else if (compareDateRange(value, thisYear)) {
      return "year"
    } else {
      return undefined
    }
  }

  const compareDateRange = (value1: DateRange, value2: DateRange) => {
    if (!value1.to && !value2.to) {
      return value1.from?.getDate() == value2.from?.getDate()
    } else if (!value1.to) {
      return (
        value1.from?.getDate() == value2.from?.getDate() && value1.from?.getDate() == value2.to?.getDate()
      )
    } else if (!value2.to) {
      return (
        value1.from?.getDate() == value2.from?.getDate() && value1.to?.getDate() == value2.from?.getDate()
      )
    } else {
      return (
        value1.from?.getDate() == value2.from?.getDate() && value1.to?.getDate() == value2.to?.getDate()
      )
    }
  }

  return (
    <div className={cn("grid gap-2", className)}>
      <Popover>
        <PopoverTrigger asChild>
          <Button
            id="date"
            variant={"outline"}
            className={cn(
              "h-[32px] w-[230px] justify-center text-center font-normal",
              !date && "text-muted-foreground"
            )}
          >
            <CalendarIcon className="mr-2 h-4 w-4" />
            {date?.from ? (
              date.to ? (
                <>
                  {format(date.from, "yyyy/MM/dd")} - {format(date.to, "yyyy/MM/dd")}
                </>
              ) : (
                format(date.from, "yyyy/MM/dd")
              )
            ) : (
              <span>Сонгоно уу...</span>
            )}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align="start">
          <div className="m-1">
            <Select
              value={preset}
              onValueChange={(value) => {
                setPreset(value)
                setDateByPreset(value)
              }}
            >
              <SelectTrigger>
                <SelectValue placeholder="Сонгоно уу..." />
              </SelectTrigger>
              <SelectContent position="popper">
                <SelectItem value="today">Өнөөдөр</SelectItem>
                <SelectItem value="week">Энэ долоо хоног</SelectItem>
                <SelectItem value="month">Энэ сар</SelectItem>
                <SelectItem value="quarter">Энэ улирал</SelectItem>
                <SelectItem value="year">Энэ жил</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Calendar
            initialFocus
            mode="range"
            defaultMonth={date?.from}
            selected={date}
            onSelect={(value) => {
              setDate(value)
              setPresetByCalendar(value)
              handleChange(value)
            }}
            numberOfMonths={2}
          />
        </PopoverContent>
      </Popover>
    </div>
  )
}
