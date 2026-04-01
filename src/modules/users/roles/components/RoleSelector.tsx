"use client"

import useGetRoles from "../hooks/useGetRoles"
import { ComboboxMultiple } from "@/components/combobox-multiple"
import React from "react"

interface IProps {
  values?: number[]
  setValues: (newValues: number[]) => void
  className?: string
  disabled?: boolean
}

const RoleSelector = ({ values, setValues, className, disabled }: IProps) => {
  const { data, isLoading, error } = useGetRoles()

  if (isLoading) {
    return <div>Loading...</div>
  }

  if (error) {
    return <div>Error message: {error.message}</div>
  }

  return (
    <ComboboxMultiple
      datas={data!.map((role) => {
        return { value: role.id.toString(), label: role.description }
      })}
      values={values ? values.map((value) => value.toString()) : []}
      setValues={(newValues) => setValues(newValues.map((newValue) => Number(newValue)))}
      className={className}
      disabled={disabled}
    />
  )
}

export default RoleSelector
