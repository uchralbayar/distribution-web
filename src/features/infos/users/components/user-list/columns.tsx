import { UserListResponse } from "../../types/user-list-response"
import { CreateOTPButton } from "../create-otp-button"
import { DeleteUserButton } from "../delete-user-button"
import { EditUserButton } from "../edit-user-button"
import { RestoreUserButton } from "../restore-user-button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Space, Tag, type TableProps } from "antd"

interface IProps {
  onChange: () => void
}

export const UserColumns = ({ onChange }: IProps): TableProps<UserListResponse>["columns"] => [
  {
    title: "Нэвтрэх нэр / имэйл",
    dataIndex: "name",
    key: "name",
    render: (_, { name, email, avatarUrl }) => (
      <div className="flex items-center whitespace-nowrap">
        <Avatar>
          <AvatarImage src={`${process.env.NEXT_PUBLIC_API_HOST}/${avatarUrl}`} alt="User image" />
          <AvatarFallback>{name.charAt(0).toUpperCase()}</AvatarFallback>
        </Avatar>
        <div className="pl-3 md:pl-5">
          <div className="text-base font-semibold">{name}</div>
          <div className="font-normal text-gray-500">{email}</div>
        </div>
      </div>
    ),
  },
  {
    title: "Эрх",
    dataIndex: "roles",
    key: "roles",
    render: (_, { roles }) => (
      <div className="max-w-[250px] space-x-1 space-y-1">
        {roles.map((role) => (
          <Badge key={role} variant="secondary" className="whitespace-nowrap rounded-sm px-1 font-normal">
            {role}
          </Badge>
        ))}
      </div>
    ),
  },
  {
    title: "Ажилтан",
    dataIndex: "employeeName",
    key: "employeeName",
  },
  {
    title: "Салбар",
    dataIndex: "divisionName",
    key: "divisionName",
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
    title: "OTP",
    dataIndex: "isOTP",
    key: "isOTP",
    render: (_, { isOTP }) => <Switch checked={isOTP} disabled />,
  },
  {
    title: "Үйлдэл",
    key: "action",
    render: (_, record) => (
      <Space size="middle">
        <CreateOTPButton userId={record.id} isDeleted={record.isDeleted} onUpdated={onChange} />
        <EditUserButton userId={record.id} isDeleted={record.isDeleted} onUpdated={onChange} />
        <RestoreUserButton userId={record.id} isDeleted={record.isDeleted} onRestored={onChange} />
        <DeleteUserButton
          userId={record.id}
          isDeleted={record.isDeleted}
          boldText={record.name}
          onDeleted={onChange}
        />
      </Space>
    ),
  },
]
