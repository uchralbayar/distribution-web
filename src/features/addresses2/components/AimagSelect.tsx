import { AimagType } from "../types/aimag-type"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import React from "react"

interface IProps {
  name?: string | undefined
  value?: string | undefined
  disabled?: boolean | undefined
  defaultValue?: string | undefined
  className?: string | undefined
  isLoading: boolean
  error: any | undefined
  datas: AimagType[]
  onValueChange?: (value: AimagType) => void
}

const AimagSelect: React.FC<IProps> = ({ className, isLoading, error, datas, onValueChange, ...props }) => {
  if (isLoading) {
    return <div>Loading...</div>
  }

  if (error) {
    return <div>Error message: {error.message}</div>
  }

  return (
    <Select
      {...props}
      onValueChange={(value) => {
        if (onValueChange) {
          onValueChange(datas?.find((aimag) => aimag.id == value)!)
        }
      }}
    >
      <SelectTrigger className={className}>
        <SelectValue placeholder="Сонгоно уу..." />
      </SelectTrigger>
      <SelectContent>
        {!datas || datas.length == 0 ? (
          <div className="flex h-20 items-center justify-center">
            <p>Мэдээлэл байхгүй байна.</p>
          </div>
        ) : (
          <ScrollArea className="h-72">
            <SelectGroup>
              {datas.map((aimag) => (
                <SelectItem key={aimag.id} value={aimag.id}>
                  {aimag.name}
                </SelectItem>
              ))}
            </SelectGroup>
          </ScrollArea>
        )}
      </SelectContent>
    </Select>
  )
}

export default AimagSelect
