import { useGetCategoriesForSelector } from "../hooks/useGetBrandsForSelector"
import { AntPrepareTreeData } from "@/lib/ant-helper"
import { TreeSelect } from "antd"
import React from "react"

interface CategorySelectorProps {
  name?: string | undefined
  value?: string | undefined
  onChange?: (value: string) => void
  disabled?: boolean | undefined
  defaultValue?: string | undefined
  className?: string | undefined
}

export const CategorySelector = React.forwardRef<HTMLElement, CategorySelectorProps>(
  ({ name, value, onChange, disabled, defaultValue, className }, ref) => {
    const { isLoading, data } = useGetCategoriesForSelector()
    console.log(data)

    return (
      <TreeSelect
        treeLine={true}
        treeData={AntPrepareTreeData(data)}
        value={value}
        onChange={onChange}
        disabled={disabled}
        placeholder="Сонгоно уу..."
        loading={isLoading}
        fieldNames={{ value: "id", label: "name" }}
        showSearch
        filterTreeNode={(value, node) => {
          return (node.name as string).includes(value)
        }}
      />
    )
  }
)
CategorySelector.displayName = "CategorySelector"
