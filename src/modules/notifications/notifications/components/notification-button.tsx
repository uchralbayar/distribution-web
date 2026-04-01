"use client"

import NotificationList from "./notification-list"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { ToastAction } from "@/components/ui/toast"
import { toast } from "@/components/ui/use-toast"
import { HubConnectionBuilder } from "@microsoft/signalr"
import { Bell } from "lucide-react"
import { getSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import React, { useEffect, useState } from "react"

const NotificationButton = () => {
  const [unreadCount, setUnreadCount] = useState<number>(0)
  const [open, setOpen] = useState<boolean>(false)
  const router = useRouter()

  useEffect(() => {
    notificationHubListener()
  }, [router])

  const notificationHubListener = () => {
    try {
      let connection = new HubConnectionBuilder()
        .withUrl(`${process.env.NEXT_PUBLIC_HUB_BASE_URL}/notification-hub`, {
          accessTokenFactory: async () => (await getSession())?.accesstoken || "",
        })
        .withAutomaticReconnect()
        .build()

      connection.on("ReceiveUnreadCount", setUnreadCount)

      connection.on("ReceiveContent", async (data) => {
        const notification = JSON.parse(data)
        toast({
          title: notification.Header,
          description: <div dangerouslySetInnerHTML={{ __html: notification.Body }} />,
          action: (
            <ToastAction altText="Goto url" onClick={() => router.push(notification.Url)}>
              Харах
            </ToastAction>
          ),
        })
      })

      connection
        .start()
        .then(() => console.log("Connected to NotificationHub"))
        .catch((err) => console.error("NotificationHub connection error:", err))
    } catch (e) {
      console.log(e)
    }
  }

  return (
    <DropdownMenu open={open} onOpenChange={(value) => setOpen(value)}>
      <DropdownMenuTrigger asChild>
        <Button title="Мэдэгдэл" variant="ghost" className="relative px-3" onClick={() => setOpen(true)}>
          <Bell />
          {unreadCount > 0 && (
            <div className="absolute right-2 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-rose-600 text-[11px] text-white">
              {unreadCount}
            </div>
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="max-h-96 overflow-auto">
        <NotificationList onOpened={() => setOpen(false)} />
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export default NotificationButton
