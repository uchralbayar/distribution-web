import { BagType } from "../types/bag-type"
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
  datas: BagType[]
  onValueChange?: (value: BagType) => void
}

const BagSelect: React.FC<IProps> = ({ className, isLoading, error, datas, onValueChange, ...props }) => {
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
          onValueChange(datas?.find((bag) => bag.id == value)!)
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
              {datas.map((bag) => (
                <SelectItem key={bag.id} value={bag.id}>
                  {bag.name}
                </SelectItem>
              ))}
            </SelectGroup>
          </ScrollArea>
        )}
      </SelectContent>
    </Select>
  )
}

export default BagSelect
