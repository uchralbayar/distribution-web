import { Button } from "./ui/button"
import { Calendar } from "./ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover"
import { cn } from "@/lib/utils"
import { CalendarIcon } from "@radix-ui/react-icons"
import { format } from "date-fns"
import React from "react"
import { SelectSingleEventHandler } from "react-day-picker"

export interface DatePickerProps {
  value?: Date
  disabled?: boolean
  onChange?: SelectSingleEventHandler
}

const DatePicker = React.forwardRef<HTMLButtonElement, DatePickerProps>(
  ({ value, disabled, onChange }, ref) => {
    return (
      <Popover>
        <PopoverTrigger asChild>
          <Button
            variant={"outline"}
            className={cn("pl-3 text-left font-normal", !value && "text-muted-foreground")}
            disabled={disabled}
            ref={ref}
          >
            {value ? format(value, "yyyy/MM/dd") : <span>Сонгоно уу...</span>}
            <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align="start">
          <Calendar
            mode="single"
            selected={value}
            onSelect={onChange}
            disabled={(date) => date > new Date("2100-01-01") || date < new Date("1900-01-01")}
            initialFocus
          />
        </PopoverContent>
      </Popover>
    )
  }
)
DatePicker.displayName = "DatePicker"

export default DatePicker
