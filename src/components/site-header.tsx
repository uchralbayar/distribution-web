import { HelpButton } from "./help-button"
import { MainNav } from "./main-nav"
import { MobileNav } from "./mobile-nav"
import { ThemeToggle } from "./theme-toggle"
import UserMenu from "./user-menu"
import NotificationButton from "@/modules/notifications/notifications/components/notification-button"
import React from "react"

const SiteHeader = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center">
        <MainNav />
        <MobileNav />
        <div className="flex flex-1 items-center justify-end space-x-4">
          <nav className="flex items-center space-x-1">
            <ThemeToggle />
            <NotificationButton />
            <HelpButton />
            <div className="w-2"></div>
            <UserMenu />
          </nav>
        </div>
      </div>
    </header>
  )
}

export default SiteHeader
