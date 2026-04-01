import { ProductGroupListResponse } from "../../types/product-group-list-response"
import ProductColumns from "./columns"
import { ProductGroupFilterForm } from "./filters/form"
import { ProductGroupFilterParams } from "./filters/schema"
import RefreshButton from "@/components/RefreshButton"
import { AntdDataTableViewOptions } from "@/components/data-table/antd-data-table-view-options"
import { AntPrepareTreeData } from "@/lib/ant-helper"
import { Table, Flex } from "antd"
import React, { useState } from "react"

interface IProps {
  filterParams: ProductGroupFilterParams
  data?: ProductGroupListResponse[]
  isLoading: boolean
  error: any
  onFilterChanged: (params: ProductGroupFilterParams) => void
  onDataChanged: () => void
}

const ProductGroupList: React.FC<IProps> = ({
  filterParams,
  data,
  isLoading,
  error,
  onFilterChanged,
  onDataChanged,
}) => {
  const columns = ProductColumns({ onChanged: onDataChanged })
  const [checkedList, setCheckedList] = useState(["name", "action"])

  const newColumns = columns?.map((item) => ({
    ...item,
    hidden: !checkedList?.includes(item.key as string),
  }))

  return (
    <Flex gap={12} vertical>
      <Flex gap={12} justify="space-between">
        <ProductGroupFilterForm key={0} filterParams={filterParams} onChange={onFilterChanged} />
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

export default ProductGroupList
