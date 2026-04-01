import { CategoryListResponse } from "../../types/category-list-response"
import CustomerColumns from "./columns"
import { CategoryFilterForm } from "./filters/form"
import { CategoryFilterParams } from "./filters/schema"
import RefreshButton from "@/components/RefreshButton"
import { AntdDataTableViewOptions } from "@/components/data-table/antd-data-table-view-options"
import { AntPrepareTreeData } from "@/lib/ant-helper"
import { Table, Flex } from "antd"
import React, { useState } from "react"

interface IProps {
  filterParams: CategoryFilterParams
  data?: CategoryListResponse[]
  isLoading: boolean
  error: any
  onFilterChanged: (params: CategoryFilterParams) => void
  onDataChanged: () => void
}

const CategoryList: React.FC<IProps> = ({
  filterParams,
  data,
  isLoading,
  onFilterChanged,
  onDataChanged,
}) => {
  const columns = CustomerColumns({ onChanged: onDataChanged })

  const [checkedList, setCheckedList] = useState(["name", "isActive", "action"])

  const newColumns = columns?.map((item) => ({
    ...item,
    hidden: !checkedList?.includes(item.key as string),
  }))

  return (
    <Flex gap={12} vertical>
      <Flex gap={12} justify="space-between">
        <CategoryFilterForm key={0} filterParams={filterParams} onChange={onFilterChanged} />
        <div className="flex items-center space-x-5">
          <RefreshButton disabled={isLoading} onRefresh={() => onDataChanged()} />
          <AntdDataTableViewOptions
            newColumns={newColumns ?? []}
            checkedList={checkedList}
            onChangeCheckedList={(checkedList) => {
              setCheckedList(checkedList)
            }}
          />
        </div>
      </Flex>
      <Table columns={newColumns} dataSource={AntPrepareTreeData(data)} loading={isLoading} />
    </Flex>
  )
}

export default CategoryList
