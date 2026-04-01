import { useGetProductGroupsForSelector } from "../hooks/useGetProductGroupsForSelector"
import { AntPrepareTreeData } from "@/lib/ant-helper"
import { TreeSelect } from "antd"
import React from "react"

interface ProductGroupSelectorProps {
  name?: string | undefined
  value?: string | undefined
  onChange?: (value: string) => void
  disabled?: boolean | undefined
  defaultValue?: string | undefined
  className?: string | undefined
}

export const ProductGroupSelector = React.forwardRef<HTMLElement, ProductGroupSelectorProps>(
  ({ name, value, onChange, disabled, defaultValue, className }, ref) => {
    const { isLoading, data } = useGetProductGroupsForSelector()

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
ProductGroupSelector.displayName = "ProductGroupSelector"
