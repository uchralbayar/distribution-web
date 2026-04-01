import { CompanyResponse } from "../../types/company-responce"
import DeleteCompanyButton from "../delete-company-button"
import EditCompanyButton from "../edit-company-button"
import { RestoreCompanyButton } from "../restore-company-button"
import { Space, Tag, type TableProps } from "antd"
import React from "react"

interface IProps {
  onChange: () => void
}

const CompanyColumns = ({ onChange }: IProps): TableProps<CompanyResponse>["columns"] => [
  {
    title: "Код",
    dataIndex: "code",
    key: "code",
  },
  {
    title: "Нэр",
    dataIndex: "name",
    key: "name",
  },
  {
    title: "Устгасан эсэх",
    dataIndex: "isDeleted",
    key: "isDeleted",
    render: (_, { isDeleted }) => (
      <Tag
        color={isDeleted ? "red" : "green"}
        style={{
          border: `1px solid ${isDeleted ? "#F44336" : "#4CAF50"}`,
          padding: "2px 10px",
          borderRadius: "8px",
          fontWeight: 500,
        }}
      >
        {isDeleted ? "Устгагдсан" : "Хэвийн"}
      </Tag>
    ),
  },
  {
    title: "Үйлдэл",
    key: "action",
    render: (_, record) => (
      <Space size="middle">
        <EditCompanyButton companyId={record.id} isDeleted={record.isDeleted} onCompanyUpdated={onChange} />
        <RestoreCompanyButton companyId={record.id} isDeleted={record.isDeleted} onRestored={onChange} />
        <DeleteCompanyButton
          companyId={record.id}
          isDeleted={record.isDeleted}
          boldText={record.code}
          onDeleted={onChange}
        />
      </Space>
    ),
  },
]

export default CompanyColumns
