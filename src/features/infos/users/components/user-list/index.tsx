import { UserListResponse } from "../../types/user-list-response"
import { UserColumns } from "./columns"
import { AntdDataTableViewOptions } from "@/components/data-table/antd-data-table-view-options"
import { Search } from "@/components/search"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { AntPrepareData } from "@/lib/ant-helper"
import { Flex, Table } from "antd"
import React, { useEffect, useState } from "react"

interface IProps {
  data: UserListResponse[]
  isLoading: boolean
  error: any
  onChange: () => void
  setIsDeleted: (isDeleted: boolean) => void
}

export const UserList: React.FC<IProps> = ({ data, isLoading, error, onChange, setIsDeleted }) => {
  const [filteredData, setFilteredData] = useState(data)
  const [checkedList, setCheckedList] = useState([
    "name",
    "roles",
    "employeeName",
    "divisionName",
    "isOTP",
    "isDeleted",
    "action",
  ])

  useEffect(() => {
    setFilteredData(data)
  }, [data])

  if (isLoading) {
    return <div>Loading...</div>
  }

  if (error) {
    return <div>Error message: {error.message}</div>
  }

  const columns = UserColumns({ onChange })
  const newColumns = columns?.map((item) => ({
    ...item,
    hidden: !checkedList?.includes(item.key as string),
  }))

  const handleSearch = (value: string) => {
    const filtered = data.filter((item) =>
      Object.values(item).join(" ").toLowerCase().includes(value.toLowerCase())
    )
    setFilteredData(filtered)
  }

  return (
    <Flex gap={12} vertical>
      <Flex gap={12} justify="space-between">
        <div className="flex items-center gap-4">
          <Search
            placeholder="Хайх..."
            onChange={(e: string) => handleSearch(e)}
            defaultValue=""
            className="w-[450px] xl:w-[450px]"
          />
          <div className="flex items-center space-x-2">
            <Switch id="airplane-mode" onCheckedChange={(checked) => setIsDeleted(checked)} />
            <Label htmlFor="airplane-mode">Устгасан эсэх</Label>
          </div>
        </div>
        <div className="flex items-center space-x-5">
          <AntdDataTableViewOptions
            newColumns={newColumns ?? []}
            checkedList={checkedList}
            onChangeCheckedList={(checkedList) => {
              setCheckedList(checkedList)
            }}
          />
        </div>
      </Flex>
      <Table
        columns={newColumns}
        dataSource={AntPrepareData(filteredData)}
        pagination={{
          showSizeChanger: true,
          pageSizeOptions: ["5", "10", "20", "30", "50", "100", "500", "1000"],
        }}
      />
    </Flex>
  )
}
