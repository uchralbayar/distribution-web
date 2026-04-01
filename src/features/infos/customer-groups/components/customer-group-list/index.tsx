import { CustomerGroupListResponse } from "../../types/customer-group-list-response"
import CustomerColumns from "./columns"
import { CustomerGroupFilterForm } from "./filters/form"
import { CustomerGroupFilterParams } from "./filters/schema"
import RefreshButton from "@/components/RefreshButton"
import { AntdDataTableViewOptions } from "@/components/data-table/antd-data-table-view-options"
import { AntPrepareTreeData } from "@/lib/ant-helper"
import { Table, Flex } from "antd"
import React, { useState } from "react"

interface IProps {
  filterParams: CustomerGroupFilterParams
  data?: CustomerGroupListResponse[]
  isLoading: boolean
  error: any
  onFilterChanged: (params: CustomerGroupFilterParams) => void
  onDataChanged: () => void
}

const CustomerGroupList: React.FC<IProps> = ({
  filterParams,
  data,
  isLoading,
  error,
  onFilterChanged,
  onDataChanged,
}) => {
  const columns = CustomerColumns({ onChanged: onDataChanged })
  const [checkedList, setCheckedList] = useState(["name", "action"])

  const newColumns = columns?.map((item) => ({
    ...item,
    hidden: !checkedList?.includes(item.key as string),
  }))

  return (
    <Flex gap={12} vertical>
      <Flex gap={12} justify="space-between">
        <CustomerGroupFilterForm key={0} filterParams={filterParams} onChange={onFilterChanged} />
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

export default CustomerGroupList
