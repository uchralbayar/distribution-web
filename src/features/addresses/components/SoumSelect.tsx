import useGetAimagSummaries from "../hooks/useGetAimagSummaries"
import useSoums from "../hooks/useSoums"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import React from "react"
import { string } from "yup"

interface IProps {
  name?: string | undefined
  value?: string | undefined
  onValueChange?: (value: string) => void
  disabled?: boolean | undefined
  defaultValue?: string | undefined
  className?: string | undefined
  aimagId?: string | undefined
}

const SoumSelect: React.FC<IProps> = ({
  name,
  value,
  onValueChange,
  disabled,
  defaultValue,
  className,
  aimagId,
}) => {
  const { isLoading, error, data } = useSoums(aimagId ?? "")

  if (error) {
    return <div>Error message: {error.message}</div>
  }

  if (isLoading) {
    return <div>Loading...</div>
  }

  return (
    <Select
      value={value}
      name={name}
      onValueChange={onValueChange}
      disabled={disabled}
      defaultValue={defaultValue}
    >
      <SelectTrigger className={className}>
        <SelectValue placeholder="Сонгоно уу..." />
      </SelectTrigger>
      <SelectContent className={className}>
        <SelectGroup>
          {data.id == aimagId &&
            data?.soums?.map((soum, index) => (
              <SelectItem value={soum.id} key={index}>
                {soum.name}
              </SelectItem>
            ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}

export default SoumSelect
