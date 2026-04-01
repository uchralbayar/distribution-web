import useGetNotifications from "../hooks/useGetNotifications"
import NotificationItem from "./notification-item"
import { Loader2 } from "lucide-react"
import React from "react"

interface IProps {
  onOpened: () => void
}

const NotificationList: React.FC<IProps> = ({ onOpened }) => {
  const { data, isLoading, error, refetch } = useGetNotifications()

  if (isLoading) {
    return (
      <div className="flex h-20 w-80 items-center justify-center">
        <Loader2 className="h-10 w-10 animate-spin" />
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex h-20 w-80 items-center justify-center">
        <p className="text-red-300">Error message: {error.message}</p>
      </div>
    )
  }

  if (data.length == 0) {
    return (
      <div className="flex h-20 w-80 items-center justify-center">
        <p className="text-gray-400">Мэдэгдэл хоосон байна.</p>
      </div>
    )
  }

  return (
    <div>
      {data.map((notification, index) => (
        <NotificationItem key={index} notification={notification} onOpened={onOpened} />
      ))}
    </div>
  )
}

export default NotificationList
