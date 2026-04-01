import { CustomerGroupListResponse } from "../../types/customer-group-list-response"
import { RowActions } from "./row-actions"
import { TableProps } from "antd"
import React from "react"

interface IProps {
  onChanged: () => void
}

const CustomerGroupColumns = ({ onChanged }: IProps): TableProps<CustomerGroupListResponse>["columns"] => [
  {
    title: "Нэр",
    dataIndex: "name",
    key: "name",
  },
  {
    title: "Үүсгэсэн огноо",
    dataIndex: "createdOn",
    key: "createdOn",
  },
  {
    title: "Үүсгэсэн хэрэглэгч",
    dataIndex: "createdBy",
    key: "createdBy",
  },
  {
    title: "Зассан огноо",
    dataIndex: "modifiedOn",
    key: "modifiedOn",
  },
  {
    title: "Зассан хэрэглэгч",
    dataIndex: "modifiedBy",
    key: "modifiedBy",
  },
  {
    title: "Үйлдэл",
    key: "action",
    render: (_, row) => (
      <div className="flex justify-end">
        <RowActions customerGroup={row} onChanged={onChanged} />
      </div>
    ),
    align: "right",
  },
]

export default CustomerGroupColumns
