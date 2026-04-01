import useReadNotification from "../hooks/useReadNotification"
import { INotificationResponse } from "../types/INotificationResponse"
import { cn } from "@/lib/utils"
import { Loader2 } from "lucide-react"
import { useRouter } from "next/navigation"
import React from "react"

interface IProps {
  notification: INotificationResponse
  onOpened: () => void
}

const NotificationItem: React.FC<IProps> = ({ notification, onOpened }) => {
  const router = useRouter()
  const { isReading, mutateAsync } = useReadNotification(notification.id)

  const onOpen = async () => {
    if (!notification.url) {
      return
    }

    if (!notification.isRead) {
      await mutateAsync()
    }

    router.push(notification.url)
    onOpened()
  }

  return (
    <div
      className={cn(
        "my-1 flex items-center justify-between gap-5 px-3 py-2 hover:rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800",
        !notification.url ? "" : "cursor-pointer",
        notification.isRead ? "text-neutral-400 dark:text-neutral-400" : ""
      )}
      onClick={onOpen}
    >
      <div>
        <div className="text-md pb-1 font-semibold">{notification.header}</div>
        <div className="text-sm" dangerouslySetInnerHTML={{ __html: notification.body }} />
      </div>
      {isReading ? (
        <Loader2 className="h-3 w-3 animate-spin" />
      ) : (
        <div className={cn("h-3 w-3 rounded-full bg-blue-500", notification.isRead ? "hidden" : "")} />
      )}
    </div>
  )
}

export default NotificationItem
