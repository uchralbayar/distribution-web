import { RowActions } from "./row-actions"
import { Switch } from "@/components/ui/switch"
import { CategoryListResponse } from "@/features/infos/categories/types/category-list-response"
import { TableProps } from "antd"
import React from "react"

interface IProps {
  onChanged: () => void
}

const CategoryColumns = ({ onChanged }: IProps): TableProps<CategoryListResponse>["columns"] => [
  {
    title: "Нэр",
    dataIndex: "name",
    key: "name",
  },
  {
    title: "Идэвхтэй эсэх",
    key: "isActive",
    render: (_, row) => <Switch className="cursor-text" checked={row.isActive} />,
    align: "right",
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
        <RowActions category={row} onChanged={onChanged} />
      </div>
    ),
    align: "right",
  },
]

export default CategoryColumns
