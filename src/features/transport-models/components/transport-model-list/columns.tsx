import { TransportModelListResponse } from "../../types/transport-model-list-response"
import DeleteTransportModelButton from "../delete-transport-model-button"
import EditTransportModelButton from "../edit-transport-model-button"
import { RestoreTransportModelButton } from "../restore-transport-model-button"
import { Space, Tag, type TableProps } from "antd"
import React from "react"

interface IProps {
  onChange: () => void
}

const TransportModelColumns = ({ onChange }: IProps): TableProps<TransportModelListResponse>["columns"] => [
  {
    title: "Нэр",
    dataIndex: "name",
    key: "name",
  },
  {
    title: "Тайлбар",
    dataIndex: "description",
    key: "description",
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
        <EditTransportModelButton
          transportModelId={record.id}
          isDeleted={record.isDeleted}
          onTransportModelUpdated={onChange}
        />
        <RestoreTransportModelButton
          transportModelId={record.id}
          isDeleted={record.isDeleted}
          onRestored={onChange}
        />
        <DeleteTransportModelButton
          transportModelId={record.id}
          isDeleted={record.isDeleted}
          boldText={record.name}
          onDeleted={onChange}
        />
      </Space>
    ),
  },
]

export default TransportModelColumns
