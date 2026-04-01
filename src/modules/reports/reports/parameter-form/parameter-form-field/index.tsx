import { ParameterFormDateField } from "./parameter-form-date-field"
import { ParameterFormInfoField } from "./parameter-form-info-field"
import { ParameterFormNumberField } from "./parameter-form-number-field"
import { ParameterFormStatusField } from "./parameter-form-status-field"
import { ParameterFormTextField } from "./parameter-form-text-field"
import React from "react"
import { UseFormReturn } from "react-hook-form"

interface IProps {
  form: UseFormReturn<any>
  name: string
  description: string
  type: string
  infoType?: string
  statusType?: string
  isLoading: boolean
}

export const ParameterFormField: React.FC<IProps> = (props) => {
  switch (props.type) {
    case "Date":
      return <ParameterFormDateField {...props} />
    case "Text":
      return <ParameterFormTextField {...props} />
    case "Number":
      return <ParameterFormNumberField {...props} />
    case "Info":
      return ParameterFormInfoField({ ...props, infoType: props.infoType! })
    case "Status":
      return ParameterFormStatusField({ ...props, statusType: props.statusType! })
    default:
      return null
  }
}
