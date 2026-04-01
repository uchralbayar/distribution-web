import { TransportListResponse } from "../../types/transport-list-responce"
import { DeleteTransportButton } from "../delete-transport-button"
import EditTransportButton from "../edit-transport-button"
import { RestoreTransportButton } from "../restore-transport-button"
import { Space, Tag, type TableProps } from "antd"
import React from "react"

interface IProps {
  onChange: () => void
}

const TransportColumns = ({ onChange }: IProps): TableProps<TransportListResponse>["columns"] => [
  {
    title: "Улсын дугаар",
    dataIndex: "number",
    key: "number",
  },
  {
    title: "Марк",
    dataIndex: "modelName",
    key: "modelName",
  },
  {
    title: "Жолооч",
    dataIndex: "driverName",
    key: "driverName",
  },
  {
    title: "Даац/тн/",
    dataIndex: "tonnage",
    key: "tonnage",
  },
  {
    title: "Эзлэхүүн/м3/",
    dataIndex: "volume",
    key: "volume",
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
        <EditTransportButton
          transportId={record.id}
          isDeleted={record.isDeleted}
          onTransportUpdated={onChange}
        />
        <RestoreTransportButton
          transportId={record.id}
          isDeleted={record.isDeleted}
          onRestored={onChange}
        />
        <DeleteTransportButton
          transportId={record.id}
          isDeleted={record.isDeleted}
          boldText={record.number}
          onDeleted={onChange}
        />
      </Space>
    ),
  },
]

export default TransportColumns
