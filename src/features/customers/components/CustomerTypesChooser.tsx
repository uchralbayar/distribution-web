"use client"

import { ComboboxMultiple } from "@/components/combobox-multiple"
import useGetCustomerTypes from "@/features/constants/hooks/useGetCustomerTypes"
import React from "react"

interface IProps {
  values?: number[]
  setValues: (newValues: number[]) => void
  className?: string
  disabled?: boolean
}

const CustomerTypesChooser = ({ values, setValues, className, disabled }: IProps) => {
  const { data, isLoading, error } = useGetCustomerTypes()

  if (isLoading) {
    return <div>Loading...</div>
  }

  if (error) {
    return <div>Error message: {error.message}</div>
  }

  return (
    <ComboboxMultiple
      datas={data!.map((type) => {
        return { value: type.id.toString(), label: type.description }
      })}
      values={values ? values.map((value) => value.toString()) : []}
      setValues={(newValues) => setValues(newValues.map((newValue) => Number(newValue)))}
      className={className}
      disabled={disabled}
    />
  )
}

export default CustomerTypesChooser
